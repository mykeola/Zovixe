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
            ->assertJsonCount(4, 'data');
    }

    public function test_can_filter_portfolio_projects_by_category(): void
    {
        $this->seed(PortfolioSeeder::class);

        $response = $this->getJson('/api/v1/projects?category=marketing');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonPath('data.0.category', 'marketing')
            ->assertJsonPath('data.0.title', 'WE LIKE YOU. TOO :)');
    }
}
