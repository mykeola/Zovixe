<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Src\Auth\Enums\UserRole;
use Src\Auth\Models\User;
use Src\Leads\Events\LeadOutreachLogged;
use Src\Leads\Models\Lead;
use Tests\TestCase;

final class LeadsCrmApiTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private User $writer;
    private User $assistant;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::query()->create([
            'name' => 'Admin Boss',
            'email' => 'admin@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::ADMIN->value,
            'is_active' => true,
        ]);

        $this->writer = User::query()->create([
            'name' => 'Content Specialist',
            'email' => 'writer@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::CONTENT_WRITER->value,
            'is_active' => true,
        ]);

        $this->assistant = User::query()->create([
            'name' => 'Lead Outreach Specialist',
            'email' => 'assistant@zovixe.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::PERSONAL_ASSISTANT->value,
            'is_active' => true,
        ]);
    }

    public function test_personal_assistant_can_list_and_manage_leads(): void
    {
        Lead::query()->create([
            'name' => 'Michael Scott',
            'email' => 'mscott@dundermifflin.com',
            'company' => 'Dunder Mifflin',
            'status' => 'new',
        ]);

        $response = $this->actingAs($this->assistant, 'sanctum')
            ->getJson('/api/v1/admin/leads');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $names = collect($response->json('data'))->pluck('name');
        $this->assertTrue($names->contains('Michael Scott'));
    }

    public function test_personal_assistant_can_log_outreach_interaction(): void
    {
        Event::fake([LeadOutreachLogged::class]);

        $lead = Lead::query()->create([
            'name' => 'Pam Beesly',
            'email' => 'pam@dundermifflin.com',
            'company' => 'Dunder Mifflin',
            'status' => 'new',
        ]);

        $payload = [
            'channel' => 'phone',
            'notes' => 'Discussed enterprise web branding package.',
            'status' => 'in_progress',
        ];

        $response = $this->actingAs($this->assistant, 'sanctum')
            ->postJson("/api/v1/admin/leads/{$lead->id}/outreach", $payload);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'status' => 'in_progress',
                    'contact_channel' => 'phone',
                ],
            ]);

        $lead->refresh();
        $this->assertSame('in_progress', $lead->status);
        $this->assertStringContainsString('Discussed enterprise web branding package', (string) $lead->outreach_notes);

        Event::assertDispatched(LeadOutreachLogged::class);
    }

    public function test_content_writer_cannot_access_leads_management(): void
    {
        $response = $this->actingAs($this->writer, 'sanctum')
            ->getJson('/api/v1/admin/leads');

        $response->assertStatus(403);
    }

    public function test_admin_can_delete_lead(): void
    {
        $lead = Lead::query()->create([
            'name' => 'Ryan Howard',
            'email' => 'ryan@temp.com',
            'status' => 'closed_lost',
        ]);

        $response = $this->actingAs($this->admin, 'sanctum')
            ->deleteJson("/api/v1/admin/leads/{$lead->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('leads', ['id' => $lead->id]);
    }
}
