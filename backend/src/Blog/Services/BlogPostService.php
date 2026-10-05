<?php

declare(strict_types=1);

namespace Src\Blog\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Src\Auth\Models\User;
use Src\Blog\Enums\PostStatus;
use Src\Blog\Events\BlogPostCreated;
use Src\Blog\Events\BlogPostDeleted;
use Src\Blog\Events\BlogPostPublished;
use Src\Blog\Events\BlogPostUpdated;
use Src\Blog\Events\FreebieClaimed;
use Src\Blog\Models\BlogPost;
use Src\Leads\Models\Lead;
use Src\Leads\Services\LeadService;

final readonly class BlogPostService
{
    /**
     * List posts with optional filters, pagination, and eager loaded authors.
     *
     * @param array<string, mixed> $filters
     */
    public function listPosts(array $filters = [], bool $adminView = false): LengthAwarePaginator
    {
        $query = BlogPost::query()->with('author');

        if (!$adminView) {
            $query->published();
        } elseif (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['category']) && $filters['category'] !== 'all') {
            $query->where('category', $filters['category']);
        }

        if (!empty($filters['search'])) {
            $search = '%' . trim((string) $filters['search']) . '%';
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'like', $search)
                  ->orWhere('excerpt', 'like', $search)
                  ->orWhere('content', 'like', $search);
            });
        }

        $query->orderBy('published_at', 'desc')->orderBy('created_at', 'desc');

        $perPage = isset($filters['per_page']) ? (int) $filters['per_page'] : 10;

        return $query->paginate($perPage);
    }

    /**
     * Retrieve a published blog post by slug.
     */
    public function getPostBySlug(string $slug): ?BlogPost
    {
        /** @var BlogPost|null $post */
        $post = BlogPost::query()
            ->with('author')
            ->where('slug', $slug)
            ->published()
            ->first();

        return $post;
    }

    /**
     * Create a new blog post within a database transaction.
     *
     * @param array<string, mixed> $payload
     */
    public function createPost(array $payload, User $author): BlogPost
    {
        return DB::transaction(function () use ($payload, $author): BlogPost {
            $title = trim((string) $payload['title']);
            $slug = !empty($payload['slug'])
                ? Str::slug((string) $payload['slug'])
                : $this->generateUniqueSlug($title);

            $statusValue = $payload['status'] instanceof PostStatus
                ? $payload['status']->value
                : (string) ($payload['status'] ?? 'draft');

            $publishedAt = null;
            if ($statusValue === PostStatus::PUBLISHED->value) {
                $publishedAt = !empty($payload['published_at'])
                    ? $payload['published_at']
                    : now();
            }

            $post = BlogPost::query()->create([
                'title' => $title,
                'slug' => $slug,
                'excerpt' => isset($payload['excerpt']) ? trim((string) $payload['excerpt']) : null,
                'content' => (string) $payload['content'],
                'featured_image' => isset($payload['featured_image']) ? (string) $payload['featured_image'] : null,
                'category' => isset($payload['category']) ? trim((string) $payload['category']) : 'Technology',
                'status' => $statusValue,
                'author_id' => $author->id,
                'published_at' => $publishedAt,
                'meta_title' => isset($payload['meta_title']) ? (string) $payload['meta_title'] : null,
                'meta_description' => isset($payload['meta_description']) ? (string) $payload['meta_description'] : null,
                'has_freebie' => !empty($payload['has_freebie']),
                'freebie_title' => isset($payload['freebie_title']) ? trim((string) $payload['freebie_title']) : null,
                'freebie_description' => isset($payload['freebie_description']) ? trim((string) $payload['freebie_description']) : null,
                'freebie_file_path' => isset($payload['freebie_file_path']) ? (string) $payload['freebie_file_path'] : null,
                'freebie_file_name' => isset($payload['freebie_file_name']) ? (string) $payload['freebie_file_name'] : null,
                'freebie_button_cta' => isset($payload['freebie_button_cta']) ? trim((string) $payload['freebie_button_cta']) : null,
            ]);

            $post->load('author');

            // Dispatch EDA domain events
            event(new BlogPostCreated($post));

            if ($statusValue === PostStatus::PUBLISHED->value) {
                event(new BlogPostPublished($post));
            }

            return $post;
        });
    }

    /**
     * Update an existing blog post.
     *
     * @param array<string, mixed> $payload
     */
    public function updatePost(BlogPost $post, array $payload): BlogPost
    {
        return DB::transaction(function () use ($post, $payload): BlogPost {
            $wasPublished = $post->status === PostStatus::PUBLISHED;

            $data = [];

            if (isset($payload['title'])) {
                $data['title'] = trim((string) $payload['title']);
            }

            if (isset($payload['slug'])) {
                $data['slug'] = Str::slug((string) $payload['slug']);
            }

            if (array_key_exists('excerpt', $payload)) {
                $data['excerpt'] = $payload['excerpt'] !== null ? trim((string) $payload['excerpt']) : null;
            }

            if (isset($payload['content'])) {
                $data['content'] = (string) $payload['content'];
            }

            if (array_key_exists('featured_image', $payload)) {
                $data['featured_image'] = $payload['featured_image'];
            }

            if (isset($payload['category'])) {
                $data['category'] = trim((string) $payload['category']);
            }

            if (isset($payload['status'])) {
                $statusValue = $payload['status'] instanceof PostStatus
                    ? $payload['status']->value
                    : (string) $payload['status'];

                $data['status'] = $statusValue;

                if ($statusValue === PostStatus::PUBLISHED->value && $post->published_at === null) {
                    $data['published_at'] = !empty($payload['published_at']) ? $payload['published_at'] : now();
                }
            }

            if (array_key_exists('published_at', $payload) && !empty($payload['published_at'])) {
                $data['published_at'] = $payload['published_at'];
            }

            if (array_key_exists('meta_title', $payload)) {
                $data['meta_title'] = $payload['meta_title'];
            }

            if (array_key_exists('meta_description', $payload)) {
                $data['meta_description'] = $payload['meta_description'];
            }

            if (array_key_exists('has_freebie', $payload)) {
                $data['has_freebie'] = (bool) $payload['has_freebie'];
            }

            if (array_key_exists('freebie_title', $payload)) {
                $data['freebie_title'] = $payload['freebie_title'] !== null ? trim((string) $payload['freebie_title']) : null;
            }

            if (array_key_exists('freebie_description', $payload)) {
                $data['freebie_description'] = $payload['freebie_description'] !== null ? trim((string) $payload['freebie_description']) : null;
            }

            if (array_key_exists('freebie_file_path', $payload)) {
                $data['freebie_file_path'] = $payload['freebie_file_path'];
            }

            if (array_key_exists('freebie_file_name', $payload)) {
                $data['freebie_file_name'] = $payload['freebie_file_name'];
            }

            if (array_key_exists('freebie_button_cta', $payload)) {
                $data['freebie_button_cta'] = $payload['freebie_button_cta'] !== null ? trim((string) $payload['freebie_button_cta']) : null;
            }

            $post->update($data);
            $post->load('author');

            // Dispatch EDA domain events
            event(new BlogPostUpdated($post));

            if (!$wasPublished && $post->status === PostStatus::PUBLISHED) {
                event(new BlogPostPublished($post));
            }

            return $post;
        });
    }

    /**
     * Delete a blog post.
     */
    public function deletePost(BlogPost $post): void
    {
        DB::transaction(function () use ($post): void {
            $postId = $post->id;
            $slug = $post->slug;
            $title = $post->title;

            $post->delete();

            // Dispatch EDA event
            event(new BlogPostDeleted($postId, $slug, $title));
        });
    }

    /**
     * Upload and store an image asset.
     */
    public function uploadImage(UploadedFile $file): string
    {
        $path = $file->store('blog/images', 'public');
        return Storage::disk('public')->url($path);
    }

    /**
     * Upload and store a downloadable freebie document asset (PDF, ZIP, DOCX).
     *
     * @return array{file_path: string, file_name: string, download_url: string}
     */
    public function uploadFreebie(UploadedFile $file): array
    {
        $originalName = $file->getClientOriginalName();
        $extension = $file->getClientOriginalExtension() ?: 'pdf';
        $safeBase = Str::slug(pathinfo($originalName, PATHINFO_FILENAME));
        $uniqueFilename = time() . '_' . $safeBase . '.' . $extension;

        $path = $file->storeAs('blog/freebies', $uniqueFilename, 'public');

        return [
            'file_path' => $path,
            'file_name' => $originalName,
            'download_url' => Storage::disk('public')->url($path),
        ];
    }

    /**
     * Gated unlock: captures name and email into Leads CRM with full provenance and provides download details.
     *
     * @param array<string, mixed> $payload
     * @return array{download_url: string, file_name: string, freebie_title: string|null, message: string}
     */
    public function claimFreebie(BlogPost $post, array $payload, LeadService $leadService): array
    {
        $name = trim((string) $payload['name']);
        $email = strtolower(trim((string) $payload['email']));

        $source = isset($payload['source']) && !empty($payload['source']) ? trim((string) $payload['source']) : 'direct';
        $medium = isset($payload['medium']) ? trim((string) $payload['medium']) : null;
        $campaign = isset($payload['campaign']) ? trim((string) $payload['campaign']) : null;
        $referrerUrl = isset($payload['referrer_url']) ? trim((string) $payload['referrer_url']) : null;
        $landingPage = isset($payload['landing_page']) && !empty($payload['landing_page'])
            ? trim((string) $payload['landing_page'])
            : "/blog/{$post->slug}";
        $conversionPoint = isset($payload['conversion_point']) && !empty($payload['conversion_point'])
            ? trim((string) $payload['conversion_point'])
            : 'blog_gated_freebie';

        $freebieName = $post->freebie_title ?: $post->title;
        $actionTitle = "Downloaded Freebie: {$freebieName}";

        /** @var Lead|null $lead */
        $lead = Lead::query()->where('email', $email)->first();

        if ($lead === null) {
            $lead = $leadService->createLead([
                'name' => $name,
                'email' => $email,
                'service_interest' => 'Lead Magnet: ' . $freebieName,
                'message' => "Downloaded freebie '{$freebieName}' from article: '{$post->title}'",
                'status' => 'new',
                'source' => $source,
                'medium' => $medium,
                'campaign' => $campaign,
                'referrer_url' => $referrerUrl,
                'landing_page' => $landingPage,
                'conversion_point' => $conversionPoint,
                'initial_action' => $actionTitle,
            ]);
        } else {
            // Backfill lead name or attribution if empty
            $updateData = [];
            if (empty($lead->name) && !empty($name)) {
                $updateData['name'] = $name;
            }
            if (empty($lead->source) && !empty($source)) {
                $updateData['source'] = $source;
                $updateData['medium'] = $medium;
                $updateData['campaign'] = $campaign;
                $updateData['referrer_url'] = $referrerUrl;
                $updateData['landing_page'] = $landingPage;
                $updateData['conversion_point'] = $conversionPoint;
                $updateData['initial_action'] = $actionTitle;
            }
            if (!empty($updateData)) {
                $lead->update($updateData);
            }
        }

        // Record the freebie download in the lead's activity journey
        $leadService->recordActivity(
            $lead,
            'freebie_download',
            $actionTitle,
            "Downloaded free resource '{$post->freebie_file_name}' from post: {$post->title}",
            [
                'landing_page' => $landingPage,
                'referrer_url' => $referrerUrl,
                'source' => $source,
                'metadata' => [
                    'post_id' => $post->id,
                    'post_slug' => $post->slug,
                    'post_title' => $post->title,
                    'freebie_title' => $post->freebie_title,
                    'file_name' => $post->freebie_file_name,
                    'file_size' => $post->freebie_file_size,
                ],
            ]
        );

        // Cross-Module EDA Domain Event
        event(new FreebieClaimed($post, [
            'name' => $name,
            'email' => $email,
            'lead_id' => $lead->id,
            'source' => $source,
            'landing_page' => $landingPage,
        ]));

        return [
            'download_url' => url("/api/v1/blog/posts/{$post->slug}/download-freebie"),
            'file_name' => $post->freebie_file_name ?: 'resource.pdf',
            'freebie_title' => $post->freebie_title,
            'message' => "We have dispatched a copy of this resource to {$email}. You can also download it directly below.",
        ];
    }

    /**
     * Generate a unique slug for a given title.
     */
    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (BlogPost::query()
            ->where('slug', $slug)
            ->when($ignoreId !== null, fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
