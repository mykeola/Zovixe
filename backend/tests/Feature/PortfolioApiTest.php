<?php

declare(strict_types=1);

namespace Tests\Feature;

use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_retrieve_all_portfolio_projects(): void
    {
        $this->seed(PortfolioSeeder::class);

        $response = $this->getJson('/api/v1/projects');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonCount(5, 'data');
    }

    public function test_can_filter_portfolio_projects_by_category(): void
    {
        $this->seed(PortfolioSeeder::class);

        $response = $this->getJson('/api/v1/projects?category=ai_implementation');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonPath('data.0.category', 'ai_implementation')
            ->assertJsonPath('data.0.title', 'OmniFlow Autonomous Workflow Engine');
    }
}
