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
                'message' => 'Contact details recorded. Please complete your system qualification.',
                'data' => [
                    'name' => 'Alex Morgan',
                    'email' => 'alex@example.com',
                    'company' => 'Morgan Media Inc',
                    'service_interest' => 'Marketing & Paid Ads',
                ],
            ]);

        $this->assertDatabaseHas('leads', [
            'email' => 'alex@example.com',
            'status' => 'partial',
            'qualification_step' => 1,
            'is_completed' => 0,
        ]);
    }

    public function test_can_progressively_qualify_lead(): void
    {
        $initial = $this->postJson('/api/v1/leads', [
            'name' => 'Sarah Connor',
            'email' => 'sarah@skynet-defense.com',
            'phone' => '+1 555 0199',
            'source' => 'google_serp',
            'medium' => 'organic',
            'referrer_url' => 'https://www.google.com/search?q=systems+architecture+consultancy',
            'landing_page' => '/',
            'conversion_point' => 'consultancy_qualification_modal',
        ]);

        $initial->assertStatus(201);
        $leadId = $initial->json('data.id');

        // Check attribution in DB
        $this->assertDatabaseHas('leads', [
            'id' => $leadId,
            'source' => 'google_serp',
            'medium' => 'organic',
            'conversion_point' => 'consultancy_qualification_modal',
        ]);

        // Check Step 1 activity recorded
        $this->assertDatabaseHas('lead_activities', [
            'lead_id' => $leadId,
            'activity_type' => 'lead_capture_step_1',
            'source' => 'google_serp',
        ]);

        // Step 2: Company details
        $step2 = $this->patchJson("/api/v1/leads/{$leadId}/qualify", [
            'company' => 'Cyberdyne Systems',
            'website' => 'https://cyberdyne.ai',
            'business_model' => 'Enterprise B2B',
            'team_size' => '50-200',
            'revenue_range' => '$5M - $20M',
            'qualification_step' => 2,
        ]);

        $step2->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'company' => 'Cyberdyne Systems',
                    'qualification_step' => 2,
                    'is_completed' => false,
                ],
            ]);

        // Check Step 2 activity recorded
        $this->assertDatabaseHas('lead_activities', [
            'lead_id' => $leadId,
            'activity_type' => 'qualification_step_2',
        ]);

        // Step 3 & 4: Bottleneck & completion
        $step4 = $this->patchJson("/api/v1/leads/{$leadId}/qualify", [
            'primary_bottleneck' => 'Manual Onboarding & CRM Silos',
            'tech_stack' => ['Salesforce', 'HubSpot', 'Zapier'],
            'budget_range' => '$25,000 - $50,000',
            'timeline' => 'Within 30 Days',
            'target_roi' => 'Reduce client onboarding churn by 40%',
            'is_completed' => true,
        ]);

        $step4->assertStatus(200)
            ->assertJson([
                'success' => true,
                'message' => 'Thank you! Your systems audit request has been fully qualified.',
                'data' => [
                    'primary_bottleneck' => 'Manual Onboarding & CRM Silos',
                    'is_completed' => true,
                    'status' => 'qualified',
                    'qualification_step' => 4,
                ],
            ]);

        $this->assertDatabaseHas('leads', [
            'id' => $leadId,
            'is_completed' => 1,
            'status' => 'qualified',
        ]);

        // Check completion activity recorded
        $this->assertDatabaseHas('lead_activities', [
            'lead_id' => $leadId,
            'activity_type' => 'qualification_completed',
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
