<?php

declare(strict_types=1);

namespace Src\Auth\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Src\Auth\Models\User;

final class UserCreated
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * @param User $user The newly created user
     * @param string|null $plainPassword Plaintext password if provisioned
     * @param User|null $creator The admin who created the user
     */
    public function __construct(
        public readonly User $user,
        public readonly ?string $plainPassword = null,
        public readonly ?User $creator = null
    ) {}
}
