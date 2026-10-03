<?php

declare(strict_types=1);

namespace Src\Blog\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Src\Blog\Models\BlogPost;

final class BlogPostPublished
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly BlogPost $post
    ) {}
}
