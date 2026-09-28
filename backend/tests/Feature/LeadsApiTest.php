<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class LeadsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_submit_valid_consultation_lead(): void
    {
        $payload = [
            'name' => 'Alex Morgan',
            'email' => 'alex@example.com',
            'company' => 'Morgan Media Inc',
            'service_interest' => 'Marketing & Paid Ads',
            'message' => 'Looking to scale user acquisition in Q4.',
        ];

        $response = $this->postJson('/api/v1/leads', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'message' => 'Thank you! Your call request has been received. Our team will contact you shortly.',
                'data' => [
                    'name' => 'Alex Morgan',
                    'email' => 'alex@example.com',
                    'company' => 'Morgan Media Inc',
                    'service_interest' => 'Marketing & Paid Ads',
                ],
            ]);

        $this->assertDatabaseHas('leads', [
            'email' => 'alex@example.com',
            'status' => 'new',
        ]);
    }

    public function test_fails_when_required_fields_are_missing(): void
    {
        $response = $this->postJson('/api/v1/leads', []);

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
                'message' => 'The given data was invalid.',
            ])
            ->assertJsonValidationErrors(['name', 'email']);
    }

    public function test_fails_with_invalid_email_format(): void
    {
        $response = $this->postJson('/api/v1/leads', [
            'name' => 'Alex Morgan',
            'email' => 'not-a-valid-email',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }
}
