<?php

declare(strict_types=1);

namespace Src\Leads\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Src\Leads\Events\LeadCreated;
use Src\Leads\Events\LeadOutreachLogged;
use Src\Leads\Events\LeadUpdated;

final class LogLeadActivity implements ShouldQueue
{
    use InteractsWithQueue;

    public function handleCreated(LeadCreated $event): void
    {
        Log::info('EDA: New Lead received.', [
            'lead_id' => $event->lead->id,
            'email' => $event->lead->email,
            'name' => $event->lead->name,
            'service_interest' => $event->lead->service_interest,
        ]);
    }

    public function handleUpdated(LeadUpdated $event): void
    {
        Log::info('EDA: Lead status or info updated.', [
            'lead_id' => $event->lead->id,
            'status' => $event->lead->status,
        ]);
    }

    public function handleOutreach(LeadOutreachLogged $event): void
    {
        Log::info('EDA: Lead outreach logged by assistant/admin.', [
            'lead_id' => $event->lead->id,
            'actor_id' => $event->actor->id,
            'channel' => $event->channel,
            'timestamp' => now()->toIso8601String(),
        ]);
    }

    public function subscribe(\Illuminate\Events\Dispatcher $events): array
    {
        return [
            LeadCreated::class => 'handleCreated',
            LeadUpdated::class => 'handleUpdated',
            LeadOutreachLogged::class => 'handleOutreach',
        ];
    }
}
