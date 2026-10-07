<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Agents\Controllers\AdminAgentController;
use Src\Agents\Controllers\AgentChatController;

Route::prefix('v1')->group(function (): void {
    // Public AI Sales & Systems Architect Agent
    Route::post('/agents/chat', AgentChatController::class)->middleware('throttle:60,1');

    // Admin AI Copilot & Provider Configuration
    Route::middleware(['auth:sanctum'])->prefix('admin/agent')->group(function (): void {
        // Copilot endpoint accessible to all authenticated staff
        Route::post('/copilot', [AdminAgentController::class, 'copilot']);

        // Provider and Model management: Admin only
        Route::middleware(['role:admin'])->group(function (): void {
            Route::get('/providers', [AdminAgentController::class, 'getProviders']);
            Route::post('/providers/{provider}', [AdminAgentController::class, 'updateProvider']);
            Route::post('/providers/{provider}/test', [AdminAgentController::class, 'testProvider']);
        });
    });
});

// Legacy/Unversioned Fallback Alias
Route::post('/agents/chat', AgentChatController::class)->middleware('throttle:60,1');

