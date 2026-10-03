<?php

declare(strict_types=1);

namespace Src\Blog\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Src\Blog\Models\BlogPost;

/**
 * @mixin BlogPost
 */
final class BlogPostResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $wordCount = str_word_count(strip_tags((string) $this->content));
        $readingTimeMinutes = max(1, (int) ceil($wordCount / 200));

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt,
            'content' => $this->content,
            'featured_image' => $this->featured_image,
            'category' => $this->category,
            'status' => $this->status?->value ?? (string) $this->status,
            'status_label' => $this->status?->label() ?? ucfirst((string) $this->status),
            'reading_time' => "{$readingTimeMinutes} min read",
            'author' => [
                'id' => $this->author?->id ?? $this->author_id,
                'name' => $this->author?->name ?? 'Zovixe Editorial',
                'email' => $this->author?->email ?? null,
            ],
            'meta' => [
                'title' => $this->meta_title ?: $this->title,
                'description' => $this->meta_description ?: $this->excerpt,
            ],
            'has_freebie' => (bool) $this->has_freebie,
            'freebie_title' => $this->freebie_title,
            'freebie_description' => $this->freebie_description,
            'freebie_file_name' => $this->freebie_file_name,
            'freebie_file_path' => $this->freebie_file_path,
            'freebie_button_cta' => $this->freebie_button_cta ?: 'Download Free Resource',
            'freebie_download_url' => $this->has_freebie && $this->freebie_file_path
                ? url("/api/v1/blog/posts/{$this->slug}/download-freebie")
                : null,
            'published_at' => $this->published_at?->toISOString(),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
