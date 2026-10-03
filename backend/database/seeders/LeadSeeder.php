<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Src\Leads\Models\Lead;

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
                'service_interest' => 'Enterprise Web Architecture',
                'message' => 'Looking to overhaul our client investor portal with high-security authentication and reactive data visualization.',
                'status' => 'new',
                'outreach_notes' => null,
                'contact_channel' => null,
                'last_contacted_at' => null,
            ],
            [
                'name' => 'David Chen',
                'email' => 'dchen@nexuslogic.io',
                'phone' => '+1 (555) 890-1234',
                'company' => 'NexusLogic Robotics',
                'service_interest' => 'Full-Stack Modular Platform',
                'message' => 'Need a bespoke backend to stream telemetry data and display analytics on Next.js frontend.',
                'status' => 'contacted',
                'outreach_notes' => "[2026-09-29 14:15] [Jordan Reed via EMAIL]: Sent introductory deck and requested an exploratory discovery call.",
                'contact_channel' => 'email',
                'last_contacted_at' => now()->subDay(),
            ],
            [
                'name' => 'Elena Rostova',
                'email' => 'elena@solardynamics.eu',
                'phone' => '+44 20 7946 0912',
                'company' => 'Solar Dynamics Europe',
                'service_interest' => 'Brand & Web Experience',
                'message' => 'Seeking an ultra-premium brand redesign and interactive web application for our European enterprise rollout.',
                'status' => 'in_progress',
                'outreach_notes' => "[2026-09-28 11:30] [Jordan Reed via PHONE]: Held 30-min discovery call. High intent; preparing scoping proposal.",
                'contact_channel' => 'phone',
                'last_contacted_at' => now()->subDays(2),
            ],
        ];

        foreach ($leads as $lead) {
            Lead::query()->updateOrCreate(
                ['email' => $lead['email']],
                $lead
            );
        }
    }
}
