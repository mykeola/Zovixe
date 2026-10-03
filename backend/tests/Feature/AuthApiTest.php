<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Src\Auth\Enums\UserRole;
use Src\Auth\Events\UserCreated;
use Src\Auth\Events\UserLoggedIn;
use Src\Auth\Models\User;
use Tests\TestCase;

final class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private User $writer;
    private User $assistant;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::query()->create([
            'name' => 'Super Admin',
            'email' => 'admin@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::ADMIN->value,
            'is_active' => true,
        ]);

        $this->writer = User::query()->create([
            'name' => 'Blog Writer',
            'email' => 'writer@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::CONTENT_WRITER->value,
            'is_active' => true,
        ]);

        $this->assistant = User::query()->create([
            'name' => 'Lead Assistant',
            'email' => 'assistant@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::PERSONAL_ASSISTANT->value,
            'is_active' => true,
        ]);
    }

    public function test_user_can_login_with_valid_credentials(): void
    {
        Event::fake([UserLoggedIn::class]);

        $response = $this->postJson('/api/v1/auth/login', [
            'email' => 'admin@zovixe.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'token_type' => 'Bearer',
                    'user' => [
                        'email' => 'admin@zovixe.com',
                        'role' => 'admin',
                    ],
                ],
            ]);

        $this->assertNotEmpty($response->json('data.token'));
        Event::assertDispatched(UserLoggedIn::class);
    }

    public function test_login_fails_with_invalid_password(): void
    {
        $response = $this->postJson('/api/v1/auth/login', [
            'email' => 'admin@zovixe.com',
            'password' => 'wrong-pass',
        ]);

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
            ]);
    }

    public function test_authenticated_user_can_access_me_profile(): void
    {
        $response = $this->actingAs($this->writer, 'sanctum')
            ->getJson('/api/v1/auth/me');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'email' => 'writer@zovixe.com',
                    'role' => 'content_writer',
                ],
            ]);
    }

    public function test_admin_can_create_new_team_user(): void
    {
        Event::fake([UserCreated::class]);

        $payload = [
            'name' => 'Sarah Connor',
            'email' => 'sarah@zovixe.com',
            'password' => 'securepass123',
            'role' => 'content_writer',
        ];

        $response = $this->actingAs($this->admin, 'sanctum')
            ->postJson('/api/v1/admin/users', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'name' => 'Sarah Connor',
                    'email' => 'sarah@zovixe.com',
                    'role' => 'content_writer',
                ],
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'sarah@zovixe.com',
            'role' => 'content_writer',
        ]);

        Event::assertDispatched(UserCreated::class);
    }

    public function test_content_writer_cannot_create_or_manage_users(): void
    {
        $payload = [
            'name' => 'Unauthorized User',
            'email' => 'unauth@zovixe.com',
            'password' => 'securepass123',
            'role' => 'admin',
        ];

        $response = $this->actingAs($this->writer, 'sanctum')
            ->postJson('/api/v1/admin/users', $payload);

        $response->assertStatus(403);
    }

    public function test_personal_assistant_cannot_create_or_manage_users(): void
    {
        $response = $this->actingAs($this->assistant, 'sanctum')
            ->getJson('/api/v1/admin/users');

        $response->assertStatus(403);
    }
}
