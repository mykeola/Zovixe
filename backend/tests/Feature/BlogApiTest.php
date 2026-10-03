<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Src\Auth\Enums\UserRole;
use Src\Auth\Models\User;
use Src\Blog\Enums\PostStatus;
use Src\Blog\Events\BlogPostCreated;
use Src\Blog\Events\BlogPostDeleted;
use Src\Blog\Events\BlogPostPublished;
use Src\Blog\Models\BlogPost;
use Tests\TestCase;

final class BlogApiTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private User $writer;
    private User $assistant;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::query()->create([
            'name' => 'Admin User',
            'email' => 'admin@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::ADMIN->value,
            'is_active' => true,
        ]);

        $this->writer = User::query()->create([
            'name' => 'Writer User',
            'email' => 'writer@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::CONTENT_WRITER->value,
            'is_active' => true,
        ]);

        $this->assistant = User::query()->create([
            'name' => 'Assistant User',
            'email' => 'assistant@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::PERSONAL_ASSISTANT->value,
            'is_active' => true,
        ]);
    }

    public function test_public_can_view_published_posts(): void
    {
        BlogPost::query()->create([
            'title' => 'Live Article',
            'slug' => 'live-article',
            'content' => 'Publicly available article content.',
            'status' => PostStatus::PUBLISHED->value,
            'published_at' => now()->subDay(),
            'author_id' => $this->writer->id,
        ]);

        BlogPost::query()->create([
            'title' => 'Secret Draft',
            'slug' => 'secret-draft',
            'content' => 'Internal draft content.',
            'status' => PostStatus::DRAFT->value,
            'published_at' => null,
            'author_id' => $this->writer->id,
        ]);

        $response = $this->getJson('/api/v1/blog/posts');

        $response->assertStatus(200);
        $titles = collect($response->json('data'))->pluck('title');

        $this->assertTrue($titles->contains('Live Article'));
        $this->assertFalse($titles->contains('Secret Draft'));
    }

    public function test_content_writer_can_create_and_publish_blog_post(): void
    {
        Event::fake([BlogPostCreated::class, BlogPostPublished::class]);

        $payload = [
            'title' => 'Designing Modular Systems',
            'excerpt' => 'A guide to modular architecture.',
            'content' => '# Modular Systems\nDetailed architectural principles.',
            'status' => 'published',
            'category' => 'Engineering',
        ];

        $response = $this->actingAs($this->writer, 'sanctum')
            ->postJson('/api/v1/admin/blog/posts', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'title' => 'Designing Modular Systems',
                    'slug' => 'designing-modular-systems',
                    'status' => 'published',
                ],
            ]);

        $this->assertDatabaseHas('blog_posts', [
            'slug' => 'designing-modular-systems',
            'status' => 'published',
        ]);

        Event::assertDispatched(BlogPostCreated::class);
        Event::assertDispatched(BlogPostPublished::class);
    }

    public function test_personal_assistant_cannot_create_blog_posts(): void
    {
        $payload = [
            'title' => 'Assistant Post',
            'content' => 'Assistant trying to publish.',
            'status' => 'published',
        ];

        $response = $this->actingAs($this->assistant, 'sanctum')
            ->postJson('/api/v1/admin/blog/posts', $payload);

        $response->assertStatus(403);
    }

    public function test_admin_can_delete_blog_post(): void
    {
        Event::fake([BlogPostDeleted::class]);

        $post = BlogPost::query()->create([
            'title' => 'Obsolete Post',
            'slug' => 'obsolete-post',
            'content' => 'Old post content.',
            'status' => PostStatus::DRAFT->value,
            'author_id' => $this->writer->id,
        ]);

        $response = $this->actingAs($this->admin, 'sanctum')
            ->deleteJson("/api/v1/admin/blog/posts/{$post->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('blog_posts', ['id' => $post->id]);
        Event::assertDispatched(BlogPostDeleted::class);
    }
}
