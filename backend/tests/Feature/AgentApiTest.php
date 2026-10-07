<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Src\Auth\Models\User;
use Tests\TestCase;

final class AgentApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_visitor_can_chat_with_agent(): void
    {
        $response = $this->postJson('/api/agents/chat', [
            'session_id' => 'sess-test-unique-123',
            'message' => 'What AI agents can Zovixe build for our finance team?',
            'mode' => 'visitor_sales',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonStructure([
                'success',
                'data' => [
                    'session_id',
                    'message',
                    'provider_used',
                    'model_used',
                ],
            ]);
    }

    public function test_agent_validates_chat_request(): void
    {
        $response = $this->postJson('/api/agents/chat', [
            'session_id' => '',
            'message' => '',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['session_id', 'message']);
    }

    public function test_admin_can_manage_providers(): void
    {
        $admin = User::query()->create([
            'name' => 'Admin User',
            'email' => 'admin_test@zovixe.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password123'),
            'role' => 'admin',
            'is_active' => true,
        ]);

        // Get providers
        $response = $this->actingAs($admin)->getJson('/api/v1/admin/agent/providers');
        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        // Update provider
        $updateRes = $this->actingAs($admin)->postJson('/api/v1/admin/agent/providers/gemini', [
            'model' => 'gemini-1.5-pro',
            'temperature' => 0.4,
            'is_active' => true,
            'is_fallback' => false,
        ]);

        $updateRes->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'provider' => 'gemini',
                    'model' => 'gemini-1.5-pro',
                ],
            ]);
    }
}
