<?php

declare(strict_types=1);

namespace Src\Leads\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Src\Blog\Events\FreebieClaimed;
use Src\Leads\Events\LeadActivityRecorded;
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
            'source' => $event->lead->source,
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

    public function handleActivityRecorded(LeadActivityRecorded $event): void
    {
        Log::info('EDA: Lead journey activity recorded.', [
            'lead_id' => $event->lead->id,
            'activity_id' => $event->activity->id,
            'activity_type' => $event->activity->activity_type,
            'title' => $event->activity->title,
            'source' => $event->activity->source,
            'page_url' => $event->activity->page_url,
        ]);
    }

    public function handleFreebieClaimed(FreebieClaimed $event): void
    {
        Log::info('EDA: Blog Freebie unlocked by visitor.', [
            'post_id' => $event->post->id,
            'post_title' => $event->post->title,
            'freebie_title' => $event->post->freebie_title,
            'lead_email' => $event->leadData['email'] ?? null,
        ]);
    }

    public function subscribe(\Illuminate\Events\Dispatcher $events): array
    {
        return [
            LeadCreated::class => 'handleCreated',
            LeadUpdated::class => 'handleUpdated',
            LeadOutreachLogged::class => 'handleOutreach',
            LeadActivityRecorded::class => 'handleActivityRecorded',
            FreebieClaimed::class => 'handleFreebieClaimed',
        ];
    }
}
