<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Src\Auth\Models\User;
use Src\Blog\Enums\PostStatus;
use Src\Blog\Models\BlogPost;

final class BlogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var User|null $writer */
        $writer = User::query()->where('email', 'writer@zovixe.com')->first()
            ?? User::query()->first();

        if ($writer === null) {
            return;
        }

        $posts = [
            [
                'title' => 'Architecting Resilient Event-Driven Applications in Modern Web Ecosystems',
                'slug' => 'architecting-resilient-event-driven-applications',
                'excerpt' => 'An in-depth exploration of decoupled architectures, asynchronous domain messaging, and event choreography in high-scale systems.',
                'content' => "## The Evolution of Event-Driven Architectures\n\nTraditional request-response models often create tight coupling between discrete business sub-domains. In this deep dive, we explore how Event-Driven Architecture (EDA) paired with a Modular Monolith delivers peak developer velocity without sacrificing domain isolation.\n\n### Key Pillars\n- **Domain Decoupling**: Separate write models from side-effects.\n- **Asynchronous Execution**: Offload heavy mutations and notifications to background worker queues.\n- **Auditability**: Capture state transitions explicitly via domain event streams.",
                'featured_image' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Engineering',
                'status' => PostStatus::PUBLISHED->value,
                'published_at' => now()->subDays(3),
                'meta_title' => 'Event-Driven Architectures in Web Apps | Zovixe',
                'meta_description' => 'Explore how Event-Driven Architecture paired with a Modular Monolith delivers peak developer velocity.',
                'has_freebie' => true,
                'freebie_title' => 'Event-Driven Systems Architecture Blueprint (PDF)',
                'freebie_description' => 'Download our complete 14-page technical implementation guide, database schema patterns, and queue error-handling checklist for high-scale applications.',
                'freebie_file_name' => 'zovixe-event-driven-architecture-blueprint.pdf',
                'freebie_file_path' => 'blog/freebies/zovixe-event-driven-architecture-blueprint.pdf',
                'freebie_button_cta' => 'Download Architecture Blueprint',
            ],
            [
                'title' => 'The Next Era of Product Design: Kinetic Typography and Spatial Interfaces',
                'slug' => 'next-era-product-design-kinetic-typography',
                'excerpt' => 'How subtle physics-informed interactions and deliberate micro-animations elevate modern digital brand identity.',
                'content' => "## Beyond Static Interfaces\n\nModern web experiences are no longer static digital brochures. Users expect living, reactive canvases that communicate status and context through physics, subtle gradients, and motion choreography.\n\n### Crafting Emotional Micro-interactions\n1. Purposeful feedback on state changes\n2. Spatial consistency across breakpoints\n3. Zero latency perception via optimistic UI rendering",
                'featured_image' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Design',
                'status' => PostStatus::PUBLISHED->value,
                'published_at' => now()->subDay(),
                'meta_title' => 'Kinetic Typography & Spatial Design | Zovixe',
                'meta_description' => 'How subtle physics-informed interactions and deliberate micro-animations elevate brand identity.',
            ],
            [
                'title' => 'Upcoming Breakthroughs in Edge Compute and Distributed State',
                'slug' => 'upcoming-breakthroughs-edge-compute-distributed-state',
                'excerpt' => 'A draft analysis on moving compute to distributed edge nodes and its implications for database consistency.',
                'content' => "## The Frontier of Edge Computing\n\nDraft content covering distributed consensus protocols, edge key-value stores, and transactional guarantees across geographic boundaries...",
                'featured_image' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Infrastructure',
                'status' => PostStatus::DRAFT->value,
                'published_at' => null,
                'meta_title' => 'Edge Compute Breakthroughs | Draft',
                'meta_description' => 'Analysis on moving compute to distributed edge nodes.',
            ],
        ];

        foreach ($posts as $postData) {
            BlogPost::query()->updateOrCreate(
                ['slug' => $postData['slug']],
                array_merge($postData, ['author_id' => $writer->id])
            );
        }
    }
}
