<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Src\Leads\Models\Lead;
use Src\Leads\Models\LeadActivity;

final class LeadSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $leads = [
            [
                'name' => 'Sophia Montgomery',
                'email' => 'sophia.m@veritasglobal.com',
                'phone' => '+1 (555) 234-8901',
                'company' => 'Veritas Global Capital',
                'website' => 'https://veritasglobal.com',
                'business_model' => 'Enterprise Fintech',
                'team_size' => '50-200',
                'revenue_range' => '$10M - $50M',
                'service_interest' => 'Enterprise Web Architecture',
                'primary_bottleneck' => 'Monolithic performance bottlenecks during investor reporting spikes',
                'tech_stack' => ['Laravel', 'PostgreSQL', 'Next.js', 'Docker'],
                'budget_range' => '$50k - $100k',
                'timeline' => 'Within 30 Days',
                'target_roi' => 'Reduce investor dashboard loading latency from 4.2s to sub-400ms and support 100k concurrent requests.',
                'qualification_step' => 4,
                'is_completed' => true,
                'message' => 'Looking to overhaul our client investor portal with high-security authentication and reactive data visualization.',
                'status' => 'new',
                'source' => 'google_serp',
                'medium' => 'organic',
                'campaign' => 'systems_architecture',
                'referrer_url' => 'https://www.google.com/search?q=enterprise+modular+laravel+architecture+consultancy',
                'landing_page' => '/blog/scaling-distributed-workflows-2026',
                'conversion_point' => 'blog_gated_freebie',
                'initial_action' => "Downloaded freebie 'Agency Workflow Automation Blueprint'",
                'outreach_notes' => null,
                'contact_channel' => null,
                'last_contacted_at' => null,
                'activities' => [
                    [
                        'activity_type' => 'freebie_download',
                        'title' => "Downloaded Freebie: Agency Workflow Automation Blueprint",
                        'description' => "Downloaded freebie from /blog/scaling-distributed-workflows-2026",
                        'page_url' => '/blog/scaling-distributed-workflows-2026',
                        'referrer_url' => 'https://www.google.com/search?q=enterprise+modular+laravel+architecture+consultancy',
                        'source' => 'google_serp',
                        'created_at' => now()->subDays(2),
                    ],
                    [
                        'activity_type' => 'qualification_completed',
                        'title' => 'Completed Full Consultancy Qualification (Audit Ready)',
                        'description' => 'Budget: $50k - $100k | Timeline: Within 30 Days | Bottleneck: Monolithic performance bottlenecks',
                        'page_url' => '/',
                        'referrer_url' => '/blog/scaling-distributed-workflows-2026',
                        'source' => 'internal_referral',
                        'created_at' => now()->subDays(2)->addMinutes(15),
                    ],
                ],
            ],
            [
                'name' => 'David Chen',
                'email' => 'dchen@nexuslogic.io',
                'phone' => '+1 (555) 890-1234',
                'company' => 'NexusLogic Robotics',
                'website' => 'https://nexuslogic.io',
                'business_model' => 'B2B Industrial SaaS',
                'team_size' => '20-50',
                'revenue_range' => '$5M - $10M',
                'service_interest' => 'Full-Stack Modular Platform',
                'primary_bottleneck' => 'Slow microservice communication and telemetry data streaming',
                'tech_stack' => ['Go', 'Laravel', 'Redis', 'WebSockets'],
                'budget_range' => '$25k - $50k',
                'timeline' => '1 - 3 Months',
                'target_roi' => 'Reliable real-time WebSocket telemetry pipeline with zero message loss.',
                'qualification_step' => 4,
                'is_completed' => true,
                'message' => 'Need a bespoke backend to stream telemetry data and display analytics on Next.js frontend.',
                'status' => 'contacted',
                'source' => 'linkedin',
                'medium' => 'social',
                'campaign' => 'b2b_executive_outreach',
                'referrer_url' => 'https://www.linkedin.com/feed/update/urn:li:activity:71829381920',
                'landing_page' => '/',
                'conversion_point' => 'consultancy_qualification_modal',
                'initial_action' => 'Initiated Systems Audit Qualification',
                'outreach_notes' => "[2026-09-29 14:15] [Jordan Reed via EMAIL]: Sent introductory deck and requested an exploratory discovery call.",
                'contact_channel' => 'email',
                'last_contacted_at' => now()->subDay(),
                'activities' => [
                    [
                        'activity_type' => 'lead_capture_step_1',
                        'title' => 'Started Systems Audit Qualification (Step 1 Contact Captured)',
                        'description' => 'Visitor converted via consultancy_qualification_modal from linkedin (social)',
                        'page_url' => '/',
                        'referrer_url' => 'https://www.linkedin.com/feed/update/urn:li:activity:71829381920',
                        'source' => 'linkedin',
                        'created_at' => now()->subDays(4),
                    ],
                    [
                        'activity_type' => 'qualification_completed',
                        'title' => 'Completed Full Consultancy Qualification (Audit Ready)',
                        'description' => 'Budget: $25k - $50k | Timeline: 1 - 3 Months',
                        'page_url' => '/',
                        'source' => 'linkedin',
                        'created_at' => now()->subDays(4)->addMinutes(5),
                    ],
                    [
                        'activity_type' => 'outreach_logged',
                        'title' => 'Outreach Sent via EMAIL',
                        'description' => 'Sent introductory deck and requested an exploratory discovery call.',
                        'source' => 'internal_crm',
                        'created_at' => now()->subDay(),
                    ],
                ],
            ],
            [
                'name' => 'Elena Rostova',
                'email' => 'elena@solardynamics.eu',
                'phone' => '+44 20 7946 0912',
                'company' => 'Solar Dynamics Europe',
                'website' => 'https://solardynamics.eu',
                'business_model' => 'CleanTech Enterprise',
                'team_size' => '200+',
                'revenue_range' => '$50M+',
                'service_interest' => 'Brand & Web Experience',
                'primary_bottleneck' => 'Legacy brand positioning does not reflect pan-European tier-1 leadership',
                'tech_stack' => ['Next.js', 'TailwindCSS', 'Framer Motion'],
                'budget_range' => '$100k+',
                'timeline' => 'Immediate (This Month)',
                'target_roi' => 'Enterprise institutional credibility for €40M Series B round.',
                'qualification_step' => 4,
                'is_completed' => true,
                'message' => 'Seeking an ultra-premium brand redesign and interactive web application for our European enterprise rollout.',
                'status' => 'in_progress',
                'source' => 'direct',
                'medium' => 'direct',
                'campaign' => null,
                'referrer_url' => null,
                'landing_page' => '/services',
                'conversion_point' => 'services_audit_cta',
                'initial_action' => 'Submitted Systems & Architecture Audit Request',
                'outreach_notes' => "[2026-09-28 11:30] [Jordan Reed via PHONE]: Held 30-min discovery call. High intent; preparing scoping proposal.",
                'contact_channel' => 'phone',
                'last_contacted_at' => now()->subDays(2),
                'activities' => [
                    [
                        'activity_type' => 'lead_capture_step_1',
                        'title' => 'Started Systems Audit Qualification (Step 1 Contact Captured)',
                        'description' => 'Visitor converted via services_audit_cta from direct',
                        'page_url' => '/services',
                        'source' => 'direct',
                        'created_at' => now()->subDays(6),
                    ],
                    [
                        'activity_type' => 'outreach_logged',
                        'title' => 'Outreach Sent via PHONE',
                        'description' => 'Held 30-min discovery call. High intent; preparing scoping proposal.',
                        'source' => 'phone',
                        'created_at' => now()->subDays(2),
                    ],
                ],
            ],
        ];

        foreach ($leads as $leadData) {
            $activities = $leadData['activities'] ?? [];
            unset($leadData['activities']);

            /** @var Lead $lead */
            $lead = Lead::query()->updateOrCreate(
                ['email' => $leadData['email']],
                $leadData
            );

            foreach ($activities as $activityData) {
                LeadActivity::query()->updateOrCreate(
                    [
                        'lead_id' => $lead->id,
                        'activity_type' => $activityData['activity_type'],
                        'title' => $activityData['title'],
                    ],
                    array_merge($activityData, ['lead_id' => $lead->id])
                );
            }
        }
    }
}
