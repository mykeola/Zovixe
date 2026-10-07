<?php

declare(strict_types=1);

namespace Src\Agents\Tools;

final class KnowledgeQueryTool
{
    public static function getDeclaration(): array
    {
        return [
            'name' => 'query_zovixe_knowledge',
            'description' => 'Retrieves verified information about Zovixe Studio: Forward Deployed Engineering, pricing/engagement models, model partnerships, and systems audit process.',
            'parameters' => [
                'type' => 'object',
                'properties' => [
                    'topic' => [
                        'type' => 'string',
                        'enum' => ['engagement_models', 'model_partnerships', 'systems_audit', 'fde_vs_traditional_hire', 'contact_info'],
                        'description' => 'Specific topic to retrieve authoritative context about.',
                    ],
                ],
                'required' => ['topic'],
            ],
        ];
    }

    public static function execute(array $args): array
    {
        $topic = (string) ($args['topic'] ?? 'systems_audit');

        $knowledge = [
            'engagement_models' => [
                'models' => [
                    'Dedicated FDE Pod' => 'Embedded senior Forward Deployed Engineers inside your codebase with daily standups, production CI/CD, and guaranteed delivery.',
                    'Production AI Accelerator' => 'Fixed-scope, 4-6 week sprint to build, test, and ship a specific production AI agent or pipeline from architecture to launch.',
                    'Advisory & Architecture Blueprint' => 'High-touch strategic systems audit with structural technical blueprints, vendor evaluations, and data isolation roadmaps.',
                ],
            ],
            'model_partnerships' => [
                'partners' => 'Zovixe is strictly model-agnostic. We architect production systems across Anthropic (Claude 3.5 Sonnet / Haiku), OpenAI (GPT-4o), and Google (Gemini 1.5 Pro / Flash).',
                'benefit' => 'Clients are never vendor locked-in. If an API price changes or a faster model launches, our dynamic routing gateways switch seamlessly.',
            ],
            'systems_audit' => [
                'overview' => 'We offer a high-value, no-obligation systems audit for founders and technical leaders.',
                'deliverable' => 'We review your operations, pinpoint manual friction, and produce an architectural blueprint showing exactly how AI agents can streamline operations.',
                'cost' => 'Free, zero obligation initial diagnosis.',
            ],
            'fde_vs_traditional_hire' => [
                'traditional_hiring' => '4-6 months to hire, $180k+ annual overhead per senior engineer, high equity cost, risky onboarding.',
                'zovixe_fde' => 'Ship to production within 14 days, zero recruiting friction, battle-tested agent architectures, pay for output and outcomes.',
            ],
            'contact_info' => [
                'email' => 'hello@zovixe.com',
                'headquarters' => 'Zovixe Digital Studio / Mivex Capital Group',
                'booking' => 'Book a free structural systems audit directly on the website.',
            ],
        ];

        return [
            'success' => true,
            'topic' => $topic,
            'data' => $knowledge[$topic] ?? $knowledge['systems_audit'],
        ];
    }
}
