<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Src\Auth\Enums\UserRole;
use Src\Auth\Models\User;
use Src\Blog\Enums\PostStatus;
use Src\Blog\Models\BlogPost;
use Tests\TestCase;

final class BlogFreebieApiTest extends TestCase
{
    use RefreshDatabase;

    private function createWriter(): User
    {
        return User::query()->create([
            'name' => 'Writer User',
            'email' => 'writer@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::CONTENT_WRITER->value,
            'is_active' => true,
        ]);
    }

    public function test_content_writer_can_upload_freebie_and_create_post_with_resource(): void
    {
        Storage::fake('public');

        $writer = $this->createWriter();

        $token = $writer->createToken('test')->plainTextToken;

        // 1. Upload freebie file
        $file = UploadedFile::fake()->create('zovixe-systems-blueprint.pdf', 1024, 'application/pdf');

        $uploadResponse = $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/admin/blog/upload-freebie', [
                'file' => $file,
            ]);

        $uploadResponse->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'file_name' => 'zovixe-systems-blueprint.pdf',
                ],
            ]);

        $filePath = $uploadResponse->json('data.file_path');
        $this->assertNotEmpty($filePath);

        // 2. Create post with freebie attached
        $postResponse = $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/admin/blog/posts', [
                'title' => 'Scaling Distributed Workflows in 2026',
                'content' => 'Comprehensive deep-dive into event-driven agency infrastructure...',
                'status' => PostStatus::PUBLISHED->value,
                'has_freebie' => true,
                'freebie_title' => 'Agency Workflow Automation Blueprint (PDF)',
                'freebie_description' => 'The step-by-step systems architecture checklist.',
                'freebie_file_path' => $filePath,
                'freebie_file_name' => 'zovixe-systems-blueprint.pdf',
                'freebie_button_cta' => 'Download Blueprint',
            ]);

        $postResponse->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'has_freebie' => true,
                    'freebie_title' => 'Agency Workflow Automation Blueprint (PDF)',
                    'freebie_file_name' => 'zovixe-systems-blueprint.pdf',
                ],
            ]);

        $this->assertDatabaseHas('blog_posts', [
            'has_freebie' => 1,
            'freebie_title' => 'Agency Workflow Automation Blueprint (PDF)',
        ]);
    }

    public function test_public_user_can_claim_freebie_and_is_recorded_as_lead(): void
    {
        Storage::fake('public');

        $writer = $this->createWriter();

        $fakeFilePath = 'blog/freebies/systems-audit.pdf';
        Storage::disk('public')->put($fakeFilePath, 'Fake PDF document content');

        $post = BlogPost::query()->create([
            'title' => 'Building High-Converting B2B Funnels',
            'slug' => 'building-high-converting-b2b-funnels',
            'content' => 'Article discussing conversion optimization and systems architecture...',
            'status' => PostStatus::PUBLISHED->value,
            'published_at' => now(),
            'author_id' => $writer->id,
            'has_freebie' => true,
            'freebie_title' => 'B2B Funnel Systems Matrix',
            'freebie_description' => 'Full breakdown of our top-converting funnel models.',
            'freebie_file_path' => $fakeFilePath,
            'freebie_file_name' => 'b2b-funnel-matrix.pdf',
            'freebie_button_cta' => 'Unlock Funnel Matrix',
        ]);

        // Public claim request
        $response = $this->postJson("/api/v1/blog/posts/{$post->slug}/claim-freebie", [
            'name' => 'David Vance',
            'email' => 'david@vancemedia.com',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'file_name' => 'b2b-funnel-matrix.pdf',
                    'freebie_title' => 'B2B Funnel Systems Matrix',
                ],
            ]);

        // Verify lead was recorded in database
        $this->assertDatabaseHas('leads', [
            'name' => 'David Vance',
            'email' => 'david@vancemedia.com',
            'service_interest' => 'Lead Magnet: B2B Funnel Systems Matrix',
            'status' => 'new',
        ]);

        // Test direct download stream
        $downloadResponse = $this->get("/api/v1/blog/posts/{$post->slug}/download-freebie");
        $downloadResponse->assertStatus(200);
        $downloadResponse->assertHeader('content-disposition');
    }

    public function test_public_user_claim_freebie_tracks_provenance_attribution_and_activity_journey(): void
    {
        Storage::fake('public');

        $writer = $this->createWriter();

        $fakeFilePath = 'blog/freebies/architecture-blueprint.pdf';
        Storage::disk('public')->put($fakeFilePath, 'Fake PDF document content');

        $post = BlogPost::query()->create([
            'title' => 'Building Event-Driven Systems in Laravel',
            'slug' => 'building-event-driven-systems-laravel',
            'content' => 'Deep dive into decoupled architectures...',
            'status' => PostStatus::PUBLISHED->value,
            'published_at' => now(),
            'author_id' => $writer->id,
            'has_freebie' => true,
            'freebie_title' => 'Software Architecture Blueprint',
            'freebie_file_path' => $fakeFilePath,
            'freebie_file_name' => 'software-architecture-blueprint.pdf',
        ]);

        $payload = [
            'name' => 'Alexander Pierce',
            'email' => 'alexander@piercecloud.com',
            'source' => 'google_serp',
            'medium' => 'organic',
            'campaign' => 'systems_blueprint_search',
            'referrer_url' => 'https://www.google.com/search?q=laravel+event+driven+architecture+blueprint',
            'landing_page' => "/blog/{$post->slug}",
            'conversion_point' => 'blog_gated_freebie',
        ];

        $response = $this->postJson("/api/v1/blog/posts/{$post->slug}/claim-freebie", $payload);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'file_name' => 'software-architecture-blueprint.pdf',
                    'freebie_title' => 'Software Architecture Blueprint',
                ],
            ]);

        // Verify lead attribution is stored
        $this->assertDatabaseHas('leads', [
            'name' => 'Alexander Pierce',
            'email' => 'alexander@piercecloud.com',
            'source' => 'google_serp',
            'medium' => 'organic',
            'campaign' => 'systems_blueprint_search',
            'landing_page' => "/blog/{$post->slug}",
            'conversion_point' => 'blog_gated_freebie',
            'initial_action' => 'Downloaded Freebie: Software Architecture Blueprint',
        ]);

        // Verify activity was recorded in lead_activities table
        $this->assertDatabaseHas('lead_activities', [
            'activity_type' => 'freebie_download',
            'title' => 'Downloaded Freebie: Software Architecture Blueprint',
            'page_url' => "/blog/{$post->slug}",
            'source' => 'google_serp',
        ]);
    }

    public function test_claim_fails_when_name_or_email_is_missing(): void
    {
        $writer = $this->createWriter();

        $post = BlogPost::query()->create([
            'title' => 'Enterprise Architecture Guide',
            'slug' => 'enterprise-architecture-guide',
            'content' => 'Article content...',
            'status' => PostStatus::PUBLISHED->value,
            'published_at' => now(),
            'author_id' => $writer->id,
            'has_freebie' => true,
            'freebie_title' => 'Enterprise Guide PDF',
            'freebie_file_path' => 'blog/freebies/guide.pdf',
            'freebie_file_name' => 'guide.pdf',
        ]);

        $response = $this->postJson("/api/v1/blog/posts/{$post->slug}/claim-freebie", []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email']);
    }
}
