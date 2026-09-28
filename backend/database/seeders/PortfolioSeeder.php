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
        $projects = [
            [
                'title' => 'WE LIKE YOU. TOO :)',
                'slug' => 'we-like-you-too',
                'category' => 'marketing',
                'category_label' => 'Marketing',
                'headline' => 'Marketing',
                'description' => 'In a world saturated with digital noise, our client needed to make a bold statement and leave a lasting impression through immersive wall marketing strategy.',
                'image_url' => '/images/portfolio-marketing.jpg',
                'quote' => 'A bold statement that cut straight through the noise.',
                'client_name' => 'FirstPlace Studio Showcase',
                'order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => 'Apex Horizon Platform',
                'slug' => 'apex-horizon-platform',
                'category' => 'web_design',
                'category_label' => 'Web Design',
                'headline' => 'Web Design & Interactive Experience',
                'description' => 'Designing an ultra-responsive, sleek SaaS frontend that increased demo conversions by 310% in the first quarter post-launch.',
                'image_url' => '/images/portfolio-webdesign.jpg',
                'quote' => 'Fluid micro-interactions and seamless conversion funnels.',
                'client_name' => 'Apex Cloud Tech',
                'order' => 2,
                'is_featured' => false,
            ],
            [
                'title' => 'Lumina Aesthetic Brand System',
                'slug' => 'lumina-aesthetic-brand-system',
                'category' => 'branding',
                'category_label' => 'Branding',
                'headline' => 'Brand Identity & Design System',
                'description' => 'Complete visual identity overhaul including typographic rules, cohesive color design tokens, packaging, and tactile marketing collateral.',
                'image_url' => '/images/portfolio-branding.jpg',
                'quote' => 'A distinct visual voice that commands premium pricing.',
                'client_name' => 'Lumina Lifestyle',
                'order' => 3,
                'is_featured' => false,
            ],
            [
                'title' => 'Viral Velocity Social Launch',
                'slug' => 'viral-velocity-social-launch',
                'category' => 'social_media',
                'category_label' => 'Social Media',
                'headline' => 'Social Media Strategy & Paid Growth',
                'description' => 'High-velocity short-form creative and paid audience targeting reaching 8.4M organic impressions with a 4.8x return on ad spend.',
                'image_url' => '/images/portfolio-social.jpg',
                'quote' => 'Engaging creative that drove massive brand adoption.',
                'client_name' => 'Velocity Ventures',
                'order' => 4,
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
