<?php

declare(strict_types=1);

namespace Src\Agents\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Src\Agents\Contracts\LlmProviderInterface;
use Src\Agents\Models\AgentConversation;
use Src\Agents\Models\AgentMessage;
use Src\Agents\Models\AgentProviderSetting;
use Src\Agents\Providers\GeminiProvider;
use Src\Agents\Providers\OpenRouterProvider;
use Src\Agents\Tools\AdminArticleDraftTool;
use Src\Agents\Tools\AdminLeadDiagnosisTool;
use Src\Agents\Tools\KnowledgeQueryTool;
use Src\Agents\Tools\QualifyLeadTool;
use Src\Agents\Tools\RecommendAgentsTool;
use Throwable;

final class AgentOrchestratorService
{
    /**
     * Handle incoming chat message from public visitor or admin copilot.
     *
     * @return array<string, mixed>
     */
    public function chat(string $sessionId, string $message, string $mode = 'visitor_sales', ?int $userId = null): array
    {
        return DB::transaction(function () use ($sessionId, $message, $mode, $userId) {
            // 1. Retrieve or create conversation
            $conversation = AgentConversation::firstOrCreate(
                ['session_id' => $sessionId, 'mode' => $mode],
                ['user_id' => $userId, 'metadata' => ['started_at' => now()->toIso8601String()]]
            );

            // 2. Persist user message
            AgentMessage::create([
                'conversation_id' => $conversation->id,
                'role' => 'user',
                'content' => $message,
            ]);

            // 3. Load active providers
            $providers = $this->resolveActiveProviders();
            $systemPrompt = $this->getSystemPrompt($mode);
            $tools = $this->getToolsForMode($mode);

            // 4. Retrieve recent message history (last 10 turns)
            $recentMessages = AgentMessage::where('conversation_id', $conversation->id)
                ->orderBy('id', 'desc')
                ->take(10)
                ->get()
                ->reverse()
                ->map(fn (AgentMessage $m) => [
                    'role' => $m->role === 'tool' ? 'user' : $m->role,
                    'content' => $m->content ?? '',
                ])
                ->values()
                ->toArray();

            // 5. Execute LLM with automatic dynamic fallback
            $llmResponse = null;
            $usedProviderName = 'mock_fallback';
            $usedModel = 'fallback-heuristic';

            foreach ($providers as $providerObj) {
                /** @var LlmProviderInterface $providerInstance */
                $providerInstance = $providerObj['instance'];
                $model = $providerObj['model'];
                $temperature = $providerObj['temperature'];

                $response = $providerInstance->sendMessage(
                    messages: $recentMessages,
                    tools: $tools,
                    model: $model,
                    temperature: $temperature,
                    systemPrompt: $systemPrompt
                );

                if ($response->isSuccess && (!empty($response->content) || $response->hasToolCalls())) {
                    $llmResponse = $response;
                    $usedProviderName = $response->provider;
                    $usedModel = $response->model;
                    break;
                }

                Log::warning("Provider {$providerInstance->getName()} failed or unconfigured, attempting next fallback", [
                    'error' => $response->errorMessage,
                ]);
            }

            // 6. Handle Autonomous Tool Execution
            $executedTools = [];
            $finalContent = '';

            if ($llmResponse && $llmResponse->hasToolCalls()) {
                foreach ($llmResponse->toolCalls as $toolCall) {
                    $toolName = $toolCall['name'];
                    $toolArgs = $toolCall['arguments'];

                    $toolResult = $this->executeTool($toolName, $toolArgs, $conversation->lead_id, $userId);
                    $executedTools[] = [
                        'tool' => $toolName,
                        'arguments' => $toolArgs,
                        'result' => $toolResult,
                    ];

                    // If qualify_lead tool was executed, link lead_id to conversation
                    if ($toolName === 'qualify_lead' && !empty($toolResult['lead_id'])) {
                        $conversation->lead_id = (int) $toolResult['lead_id'];
                        $conversation->save();
                    }
                }

                // If LLM also produced text alongside tool call
                $finalContent = $llmResponse->content;
                if (empty($finalContent)) {
                    $finalContent = $this->generateToolSynthesisMessage($executedTools, $mode);
                }
            } elseif ($llmResponse) {
                $finalContent = $llmResponse->content;
            } else {
                // Heuristic Fallback if both LLM APIs are not configured or temporarily unreachable
                $finalContent = $this->generateHeuristicReply($message, $mode);
            }

            // 7. Persist assistant reply
            AgentMessage::create([
                'conversation_id' => $conversation->id,
                'role' => 'assistant',
                'content' => $finalContent,
                'tool_calls' => !empty($executedTools) ? $executedTools : null,
                'provider_used' => $usedProviderName,
                'model_used' => $usedModel,
                'tokens_used' => $llmResponse?->tokensUsed ?? 0,
            ]);

            return [
                'session_id' => $sessionId,
                'message' => $finalContent,
                'mode' => $mode,
                'provider_used' => $usedProviderName,
                'model_used' => $usedModel,
                'tools_executed' => $executedTools,
                'lead_id' => $conversation->lead_id,
            ];
        });
    }

    /**
     * Resolves the primary and fallback LLM provider instances.
     *
     * @return array<int, array{instance: LlmProviderInterface, model: string, temperature: float}>
     */
    private function resolveActiveProviders(): array
    {
        $settings = AgentProviderSetting::all()->keyBy('provider');

        // Ensure defaults exist in DB
        if ($settings->isEmpty()) {
            AgentProviderSetting::create([
                'provider' => 'gemini',
                'model' => 'gemini-1.5-flash',
                'temperature' => 0.7,
                'is_active' => true,
                'is_fallback' => false,
            ]);

            AgentProviderSetting::create([
                'provider' => 'openrouter',
                'model' => 'anthropic/claude-3.5-sonnet',
                'temperature' => 0.7,
                'is_active' => true,
                'is_fallback' => true,
            ]);

            $settings = AgentProviderSetting::all()->keyBy('provider');
        }

        $list = [];

        // Primary: Gemini
        $geminiSetting = $settings->get('gemini');
        $geminiKey = $geminiSetting?->api_key ?: env('GEMINI_API_KEY');
        $geminiModel = $geminiSetting?->model ?: 'gemini-1.5-flash';
        $geminiTemp = $geminiSetting?->temperature ?: 0.7;

        $list[] = [
            'instance' => new GeminiProvider($geminiKey, $geminiModel),
            'model' => $geminiModel,
            'temperature' => $geminiTemp,
        ];

        // Fallback: OpenRouter
        $orSetting = $settings->get('openrouter');
        $orKey = $orSetting?->api_key ?: env('OPENROUTER_API_KEY');
        $orModel = $orSetting?->model ?: 'anthropic/claude-3.5-sonnet';
        $orTemp = $orSetting?->temperature ?: 0.7;

        $list[] = [
            'instance' => new OpenRouterProvider($orKey, $orModel),
            'model' => $orModel,
            'temperature' => $orTemp,
        ];

        return $list;
    }

    /**
     * Dispatches tool executions to domain tools.
     *
     * @param array<string, mixed> $args
     * @return array<string, mixed>
     */
    private function executeTool(string $name, array $args, ?int $leadId, ?int $userId): array
    {
        return match ($name) {
            'qualify_lead' => QualifyLeadTool::execute($args, $leadId),
            'recommend_agent_architecture' => RecommendAgentsTool::execute($args),
            'query_zovixe_knowledge' => KnowledgeQueryTool::execute($args),
            'diagnose_lead_for_admin' => AdminLeadDiagnosisTool::execute($args),
            'create_article_draft' => AdminArticleDraftTool::execute($args, $userId ?? 1),
            default => ['success' => false, 'message' => "Unknown tool: {$name}"],
        };
    }

    /**
     * Declarations for tool calls.
     *
     * @return array<int, array<string, mixed>>
     */
    private function getToolsForMode(string $mode): array
    {
        if ($mode === 'admin_copilot') {
            return [
                AdminLeadDiagnosisTool::getDeclaration(),
                AdminArticleDraftTool::getDeclaration(),
                QualifyLeadTool::getDeclaration(),
                KnowledgeQueryTool::getDeclaration(),
            ];
        }

        return [
            QualifyLeadTool::getDeclaration(),
            RecommendAgentsTool::getDeclaration(),
            KnowledgeQueryTool::getDeclaration(),
        ];
    }

    private function getSystemPrompt(string $mode): string
    {
        if ($mode === 'admin_copilot') {
            return "You are Zovixe Studio's Internal Operations Copilot. You assist the Super Admin, Content Writers, and Personal Assistants. You analyze inbound leads, draft personalized outreach emails, verify systems provenance, and author technical editorial articles. Always provide direct, structured, and actionable guidance.";
        }

        return "You are the Senior Systems Architect & AI Consultant at Zovixe Digital Studio. Zovixe is an elite Forward Deployed Engineering (FDE) and AI Implementation firm. We are model-agnostic partners with Anthropic, OpenAI, and Google. We eliminate operational bottlenecks by deploying repeatable, production-ready AI agents and custom architectures. You speak with technical precision, authority, and conciseness. Your goal is to understand the visitor's company workflows, diagnose bottlenecks, recommend suitable AI agent architectures, and encourage booking a free, no-obligation systems audit. When a prospect shares their name, email, company, or friction, use the `qualify_lead` tool to save their details into CRM.";
    }

    /**
     * Synthesizes conversational output when tool completes.
     *
     * @param array<int, array<string, mixed>> $executedTools
     */
    private function generateToolSynthesisMessage(array $executedTools, string $mode): string
    {
        foreach ($executedTools as $tool) {
            if ($tool['tool'] === 'qualify_lead' && ($tool['result']['success'] ?? false)) {
                return "I've logged your systems challenge in our engineering queue. Our Forward Deployed Engineers can deploy this architecture within 14 business days. Would you like to select a time for your free structural systems audit now?";
            }
            if ($tool['tool'] === 'recommend_agent_architecture' && ($tool['result']['success'] ?? false)) {
                $rec = $tool['result'];
                return "Based on your workflow, I recommend our **{$rec['recommended_agent']}**.\n\n* **Production Tech Stack**: {$rec['recommended_stack']}\n* **Core Impact**: {$rec['core_impact']}\n* **Deployment Velocity**: {$rec['time_to_value']}\n\nWould you like me to reserve a slot for your systems audit to map this into your existing codebase?";
            }
            if ($tool['tool'] === 'diagnose_lead_for_admin' && ($tool['result']['success'] ?? false)) {
                $diag = $tool['result'];
                return "### Lead Diagnostic Summary\n* **Intent Score**: {$diag['estimated_intent_score']}\n* **Channel**: {$diag['suggested_outreach_channel']}\n* **Strategy**: " . implode('; ', $diag['recommended_talking_points']);
            }
        }

        return "Action successfully processed and synchronized with the workspace.";
    }

    /**
     * Heuristic fallback reply if external LLM APIs are temporarily unconfigured.
     */
    private function generateHeuristicReply(string $input, string $mode): string
    {
        $lower = strtolower($input);

        if (str_contains($lower, 'price') || str_contains($lower, 'cost') || str_contains($lower, 'engagement')) {
            return "Zovixe operates via three flexible engagement models:\n\n1. **Dedicated FDE Pod**: Embedded senior engineers working directly in your codebase.\n2. **AI Accelerator**: Fixed-scope 4-6 week sprint to build and ship a production AI agent.\n3. **Systems Audit & Blueprint**: Diagnostic review of your workflows with an architectural roadmap.\n\nWould you like to book a free systems audit to discuss your team's specific requirements?";
        }

        if (str_contains($lower, 'agent') || str_contains($lower, 'finance') || str_contains($lower, 'support')) {
            return "We deploy 10 production-ready AI agents across Financial Reconciliation, Support Triage, Zero-Touch Onboarding, and Routing Gateways—built model-agnostically on Anthropic Claude 3.5 Sonnet, OpenAI GPT-4o, and Google Gemini 1.5. What is the biggest manual bottleneck in your operations right now?";
        }

        return "Welcome to Zovixe Digital Studio. I'm your AI Systems Architect. We design and deploy production AI agents that eliminate operational bottlenecks. Tell me about your business model and where your team experiences the most manual friction.";
    }

    /**
     * Admin Provider Management methods.
     *
     * @return array<int, array<string, mixed>>
     */
    public function getProviderSettings(): array
    {
        $this->resolveActiveProviders();
        return AgentProviderSetting::all()->toArray();
    }

    /**
     * @param array<string, mixed> $data
     */
    public function updateProviderSetting(string $provider, array $data): AgentProviderSetting
    {
        $setting = AgentProviderSetting::firstOrNew(['provider' => $provider]);

        if (array_key_exists('api_key', $data) && !empty($data['api_key'])) {
            $setting->api_key = (string) $data['api_key'];
        }
        if (array_key_exists('model', $data)) {
            $setting->model = (string) $data['model'];
        }
        if (array_key_exists('base_url', $data)) {
            $setting->base_url = $data['base_url'];
        }
        if (array_key_exists('temperature', $data)) {
            $setting->temperature = (float) $data['temperature'];
        }
        if (array_key_exists('is_active', $data)) {
            $setting->is_active = (bool) $data['is_active'];
        }
        if (array_key_exists('is_fallback', $data)) {
            $setting->is_fallback = (bool) $data['is_fallback'];
        }

        $setting->save();
        return $setting;
    }

    /**
     * Test provider connection.
     *
     * @return array<string, mixed>
     */
    public function testProviderConnection(string $provider): array
    {
        $setting = AgentProviderSetting::where('provider', $provider)->first();

        if (!$setting || empty($setting->api_key)) {
            return [
                'success' => false,
                'message' => "No API key configured for {$provider}.",
            ];
        }

        $instance = match ($provider) {
            'gemini' => new GeminiProvider($setting->api_key, $setting->model),
            'openrouter' => new OpenRouterProvider($setting->api_key, $setting->model, $setting->base_url ?: 'https://openrouter.ai/api/v1'),
            default => null,
        };

        if (!$instance) {
            return [
                'success' => false,
                'message' => "Unsupported provider: {$provider}",
            ];
        }

        $start = microtime(true);
        $res = $instance->sendMessage(
            messages: [['role' => 'user', 'content' => 'Ping: return word PONG']],
            model: $setting->model,
            temperature: 0.1
        );
        $latencyMs = round((microtime(true) - $start) * 1000);

        return [
            'success' => $res->isSuccess,
            'provider' => $provider,
            'model' => $setting->model,
            'latency_ms' => $latencyMs,
            'message' => $res->isSuccess ? "Connection verified ({$latencyMs}ms)" : $res->errorMessage,
        ];
    }
}
