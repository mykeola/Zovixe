<?php

declare(strict_types=1);

namespace Src\Agents\Providers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Src\Agents\Contracts\LlmProviderInterface;
use Src\Agents\DTOs\LlmResponseDto;
use Throwable;

final class OpenRouterProvider implements LlmProviderInterface
{
    public function __construct(
        private readonly ?string $apiKey = null,
        private readonly string $defaultModel = 'anthropic/claude-3.5-sonnet',
        private readonly string $baseUrl = 'https://openrouter.ai/api/v1',
    ) {}

    public function getName(): string
    {
        return 'openrouter';
    }

    /**
     * @param array<int, array<string, mixed>> $messages
     * @param array<int, array<string, mixed>> $tools
     */
    public function sendMessage(
        array $messages,
        array $tools = [],
        string $model = '',
        float $temperature = 0.7,
        ?string $systemPrompt = null
    ): LlmResponseDto {
        $apiKey = $this->apiKey ?: config('services.openrouter.api_key', env('OPENROUTER_API_KEY'));

        if (empty($apiKey)) {
            return new LlmResponseDto(
                content: '',
                isSuccess: false,
                errorMessage: 'OpenRouter API key is not configured.'
            );
        }

        $activeModel = !empty($model) ? $model : $this->defaultModel;
        $url = rtrim($this->baseUrl, '/') . '/chat/completions';

        // Prepare messages array
        $formattedMessages = [];
        if (!empty($systemPrompt)) {
            $formattedMessages[] = [
                'role' => 'system',
                'content' => $systemPrompt,
            ];
        }

        foreach ($messages as $msg) {
            $formattedMessages[] = [
                'role' => $msg['role'] ?? 'user',
                'content' => $msg['content'] ?? '',
            ];
        }

        $payload = [
            'model' => $activeModel,
            'messages' => $formattedMessages,
            'temperature' => $temperature,
        ];

        // Format tools in standard OpenAI format
        if (!empty($tools)) {
            $openAiTools = [];
            foreach ($tools as $t) {
                $openAiTools[] = [
                    'type' => 'function',
                    'function' => [
                        'name' => $t['name'],
                        'description' => $t['description'] ?? '',
                        'parameters' => $t['parameters'] ?? ['type' => 'object', 'properties' => (object)[]],
                    ],
                ];
            }
            $payload['tools'] = $openAiTools;
        }

        try {
            $response = Http::timeout(30)
                ->withHeaders([
                    'Authorization' => "Bearer {$apiKey}",
                    'HTTP-Referer' => config('app.url', 'https://zovixe.com'),
                    'X-Title' => 'Zovixe AI Agent',
                ])
                ->asJson()
                ->post($url, $payload);

            if ($response->failed()) {
                $err = $response->json('error.message') ?? $response->body();
                Log::warning('OpenRouter API request failed', ['error' => $err, 'status' => $response->status()]);
                return new LlmResponseDto(
                    content: '',
                    provider: 'openrouter',
                    model: $activeModel,
                    isSuccess: false,
                    errorMessage: "OpenRouter Error: {$err}"
                );
            }

            $json = $response->json();
            $choice = $json['choices'][0]['message'] ?? null;

            if (!$choice) {
                return new LlmResponseDto(
                    content: '',
                    provider: 'openrouter',
                    model: $activeModel,
                    isSuccess: false,
                    errorMessage: 'OpenRouter returned no message choices.'
                );
            }

            $content = $choice['content'] ?? '';
            $toolCalls = [];

            if (!empty($choice['tool_calls'])) {
                foreach ($choice['tool_calls'] as $tc) {
                    $rawArgs = $tc['function']['arguments'] ?? '{}';
                    $args = is_string($rawArgs) ? json_decode($rawArgs, true) : $rawArgs;
                    $toolCalls[] = [
                        'name' => $tc['function']['name'] ?? '',
                        'arguments' => is_array($args) ? $args : [],
                    ];
                }
            }

            $tokensUsed = $json['usage']['total_tokens'] ?? 0;

            return new LlmResponseDto(
                content: (string) $content,
                toolCalls: $toolCalls,
                provider: 'openrouter',
                model: $activeModel,
                tokensUsed: (int) $tokensUsed,
                isSuccess: true
            );
        } catch (Throwable $e) {
            Log::error('OpenRouter Provider Exception', ['exception' => $e->getMessage()]);
            return new LlmResponseDto(
                content: '',
                provider: 'openrouter',
                model: $activeModel,
                isSuccess: false,
                errorMessage: $e->getMessage()
            );
        }
    }
}
