<?php

declare(strict_types=1);

namespace Src\Leads\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Src\Auth\Models\User;
use Src\Leads\Models\Lead;

final class LeadOutreachLogged
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly Lead $lead,
        public readonly User $actor,
        public readonly string $channel,
        public readonly string $notes
    ) {}
}
