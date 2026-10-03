<?php

declare(strict_types=1);

namespace Src\Auth\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Src\Auth\Events\UserCreated;

final class SendWelcomeCredentialsNotification implements ShouldQueue
{
    use InteractsWithQueue;

    /**
     * Handle the event.
     */
    public function handle(UserCreated $event): void
    {
        Log::info('Dispatching user welcome notification and credentials log.', [
            'user_id' => $event->user->id,
            'email' => $event->user->email,
            'role' => $event->user->role?->value,
            'creator_id' => $event->creator?->id,
        ]);

        // Here an asynchronous email / notification would be sent to the provisioned user
    }
}
