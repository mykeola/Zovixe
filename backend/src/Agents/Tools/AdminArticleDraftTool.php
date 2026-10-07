<?php

declare(strict_types=1);

namespace Src\Agents\Tools;

use Illuminate\Support\Str;
use Src\Blog\Enums\PostStatus;
use Src\Blog\Models\BlogPost;

final class AdminArticleDraftTool
{
    public static function getDeclaration(): array
    {
        return [
            'name' => 'create_article_draft',
            'description' => 'Drafts a technical editorial article into the Zovixe Blog Publishing Studio for review.',
            'parameters' => [
                'type' => 'object',
                'properties' => [
                    'title' => [
                        'type' => 'string',
                        'description' => 'Compelling, technical headline for the blog post.',
                    ],
                    'category' => [
                        'type' => 'string',
                        'description' => 'Article category (e.g. AI Architecture, Event-Driven Systems, Forward Deployed Engineering, LLM Operations).',
                    ],
                    'excerpt' => [
                        'type' => 'string',
                        'description' => '1-2 sentence hook and summary.',
                    ],
                    'content' => [
                        'type' => 'string',
                        'description' => 'Full markdown content of the draft article.',
                    ],
                ],
                'required' => ['title', 'category', 'excerpt', 'content'],
            ],
        ];
    }

    public static function execute(array $args, int $authorId = 1): array
    {
        $title = trim((string) ($args['title'] ?? ''));
        $slug = Str::slug($title) . '-' . Str::random(4);

        $post = BlogPost::create([
            'title' => $title,
            'slug' => $slug,
            'excerpt' => (string) ($args['excerpt'] ?? ''),
            'content' => (string) ($args['content'] ?? ''),
            'category' => (string) ($args['category'] ?? 'AI Architecture'),
            'status' => PostStatus::Draft,
            'author_id' => $authorId,
            'meta_title' => $title,
            'meta_description' => (string) ($args['excerpt'] ?? ''),
        ]);

        return [
            'success' => true,
            'post_id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'status' => 'draft',
            'message' => "Draft article successfully saved to Blog Studio with ID #{$post->id}.",
        ];
    }
}
