<?php

declare(strict_types=1);

namespace Src\Blog\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Src\Blog\Models\BlogPost;

final class FreebieClaimed
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * @param array<string, mixed> $leadData
     */
    public function __construct(
        public readonly BlogPost $post,
        public readonly array $leadData
    ) {}
}
