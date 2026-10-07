<?php

declare(strict_types=1);

namespace Src\Agents\Tools;

final class RecommendAgentsTool
{
    public static function getDeclaration(): array
    {
        return [
            'name' => 'recommend_agent_architecture',
            'description' => 'Evaluates a company bottleneck and provides the ideal Zovixe production agent architecture recommendation from our catalog of 10 production-ready AI agents.',
            'parameters' => [
                'type' => 'object',
                'properties' => [
                    'domain' => [
                        'type' => 'string',
                        'description' => 'Business domain (e.g., finance, support, onboarding, engineering, operations, marketing, compliance).',
                    ],
                    'friction_point' => [
                        'type' => 'string',
                        'description' => 'Specific bottleneck (e.g., manual reconciliation, high ticket volume, slow onboarding, slow code reviews).',
                    ],
                ],
                'required' => ['domain'],
            ],
        ];
    }

    public static function execute(array $args): array
    {
        $domain = strtolower((string) ($args['domain'] ?? ''));
        $friction = strtolower((string) ($args['friction_point'] ?? ''));

        $catalog = [
            'finance' => [
                'agent_name' => 'Automated Financial Reconciliation & Invoicing Agent',
                'stack' => 'Python / FastAPI / LangGraph / Claude 3.5 Sonnet / Stripe API',
                'capabilities' => 'Auto-matches bank line items to invoices with 99.4% precision; flags discrepancies in real-time.',
                'timeline' => '2-3 weeks production deployment',
            ],
            'support' => [
                'agent_name' => 'Multi-Tier Intelligent Support & Triage Agent',
                'stack' => 'Next.js / WebSocket / Gemini 1.5 Flash / Zendesk & Intercom webhooks',
                'capabilities' => 'Resolves 68% of L1 support inquiries autonomously; gathers diagnostic context before escalating to humans.',
                'timeline' => '10-14 days production deployment',
            ],
            'onboarding' => [
                'agent_name' => 'Zero-Touch Client Onboarding & Verification Agent',
                'stack' => 'Laravel 11 / Horizon / OpenAI GPT-4o / DocuSign API',
                'capabilities' => 'Extracts corporate KYC docs, provisions workspace credentials, and auto-generates custom setup guides.',
                'timeline' => '2 weeks production deployment',
            ],
            'engineering' => [
                'agent_name' => 'Forward Deployed Code Quality & PR Review Agent',
                'stack' => 'GitHub Actions / Claude 3.5 Sonnet / AST Parser',
                'capabilities' => 'Autonomous security vulnerability scanning, performance regression detection, and PR architecture feedback.',
                'timeline' => '1-2 weeks production deployment',
            ],
            'operations' => [
                'agent_name' => 'Cross-System Operational Sync & Routing Gateway',
                'stack' => 'Event-Driven Architecture / Redis / Multi-LLM Router',
                'capabilities' => 'Routes unstructured requests between Slack, CRM, ERP, and databases with strict auditing.',
                'timeline' => '2-3 weeks production deployment',
            ],
        ];

        // Match domain
        $match = $catalog['operations'];
        foreach ($catalog as $key => $agent) {
            if (str_contains($domain, $key) || str_contains($friction, $key)) {
                $match = $agent;
                break;
            }
        }

        return [
            'success' => true,
            'recommended_agent' => $match['agent_name'],
            'recommended_stack' => $match['stack'],
            'core_impact' => $match['capabilities'],
            'time_to_value' => $match['timeline'],
            'model_agnostic' => 'Compatible with Anthropic Claude, OpenAI, and Google Gemini via Zovixe routing layer.',
        ];
    }
}
