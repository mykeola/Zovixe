<?php

declare(strict_types=1);

namespace Src\Leads\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Src\Leads\Models\Lead;
use Src\Leads\Models\LeadActivity;

final class LeadActivityRecorded
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly Lead $lead,
        public readonly LeadActivity $activity
    ) {}
}
