<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Src\Portfolio\Models\Project;

final class PortfolioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Project::query()->whereIn('category', ['marketing', 'web_design', 'branding', 'social_media'])->delete();

        $projects = [
            [
                'title' => 'OmniFlow Autonomous Workflow Engine',
                'slug' => 'omniflow-autonomous-workflow-engine',
                'category' => 'ai_implementation',
                'category_label' => 'AI Implementation Partner',
                'headline' => 'AI Implementation Partner',
                'description' => 'Deploying end-to-end automated pipelines that synchronize lead ingestion, autonomous qualification, and CRM orchestration without manual touchpoints.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'Eliminated 85% of routine operational overhead within 4 weeks.',
                'client_name' => 'OmniFlow Systems',
                'order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => 'Cognitive Architecture Diagnostic',
                'slug' => 'cognitive-architecture-diagnostic',
                'category' => 'ai_consulting',
                'category_label' => 'AI Consulting Partner',
                'headline' => 'AI Consulting Partner',
                'description' => 'Conducting in-depth systems audits, identifying AI automation leverage points, and designing a multi-agent architectural blueprint.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'A clear, high-leverage roadmap that unlocked massive operational velocity.',
                'client_name' => 'Veritas Global Capital',
                'order' => 2,
                'is_featured' => false,
            ],
            [
                'title' => 'Aegis Enterprise Intelligence Platform',
                'slug' => 'aegis-enterprise-intelligence-platform',
                'category' => 'enterprise_ai',
                'category_label' => 'Enterprise AI Implementation',
                'headline' => 'Enterprise AI Implementation',
                'description' => 'Architecting isolated private LLM pipelines, vector retrieval knowledge systems, and enterprise intelligence networks with strict data boundaries.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'Enterprise-grade precision and air-gapped security for sensitive workflows.',
                'client_name' => 'Apex Industrial Cloud',
                'order' => 3,
                'is_featured' => false,
            ],
            [
                'title' => 'Rapid Operations Command Engine',
                'slug' => 'rapid-operations-command-engine',
                'category' => 'forward_deployed',
                'category_label' => 'Forward Deployed Engineering',
                'headline' => 'Forward Deployed Engineering',
                'description' => 'Embedded forward-deployed engineers directly inside client teams to build custom integrations, automate telemetry, and eliminate workflow bottlenecks.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'Hands-on engineering velocity that turned roadmap goals into live production code.',
                'client_name' => 'NexusLogic Robotics',
                'order' => 4,
                'is_featured' => false,
            ],
            [
                'title' => 'VentureScale AI Launchpad',
                'slug' => 'venturescale-ai-launchpad',
                'category' => 'startup_accelerator',
                'category_label' => 'Startup Accelerator',
                'headline' => 'Startup Accelerator',
                'description' => 'Accelerating early-stage venture-backed teams from zero to scaled autonomous production with repeatable systems and modern modular architecture.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'Cut time-to-market in half while building on resilient enterprise foundations.',
                'client_name' => 'VentureScale Labs',
                'order' => 5,
                'is_featured' => false,
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->updateOrCreate(
                ['slug' => $project['slug']],
                $project
            );
        }
    }
}
