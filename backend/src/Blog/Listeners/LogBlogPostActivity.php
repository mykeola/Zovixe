<?php

declare(strict_types=1);

namespace Src\Blog\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Src\Blog\Events\BlogPostCreated;
use Src\Blog\Events\BlogPostDeleted;
use Src\Blog\Events\BlogPostPublished;
use Src\Blog\Events\BlogPostUpdated;

final class LogBlogPostActivity implements ShouldQueue
{
    use InteractsWithQueue;

    /**
     * Handle BlogPostCreated event.
     */
    public function handleCreated(BlogPostCreated $event): void
    {
        Log::info('Blog post created (draft/pending).', [
            'post_id' => $event->post->id,
            'title' => $event->post->title,
            'author_id' => $event->post->author_id,
        ]);
    }

    /**
     * Handle BlogPostPublished event.
     */
    public function handlePublished(BlogPostPublished $event): void
    {
        Log::info('Blog post published live.', [
            'post_id' => $event->post->id,
            'slug' => $event->post->slug,
            'published_at' => $event->post->published_at?->toIso8601String(),
        ]);
    }

    /**
     * Handle BlogPostUpdated event.
     */
    public function handleUpdated(BlogPostUpdated $event): void
    {
        Log::info('Blog post updated.', [
            'post_id' => $event->post->id,
            'status' => $event->post->status?->value,
        ]);
    }

    /**
     * Handle BlogPostDeleted event.
     */
    public function handleDeleted(BlogPostDeleted $event): void
    {
        Log::info('Blog post removed.', [
            'post_id' => $event->postId,
            'slug' => $event->slug,
        ]);
    }

    /**
     * Register listeners for subscriber.
     *
     * @param \Illuminate\Events\Dispatcher $events
     * @return array<string, string>
     */
    public function subscribe(\Illuminate\Events\Dispatcher $events): array
    {
        return [
            BlogPostCreated::class => 'handleCreated',
            BlogPostPublished::class => 'handlePublished',
            BlogPostUpdated::class => 'handleUpdated',
            BlogPostDeleted::class => 'handleDeleted',
        ];
    }
}
