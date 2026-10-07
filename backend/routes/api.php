<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'Zovixe API',
        'timestamp' => now()->toIso8601String(),
    ]);
});

// Modular Monolith Domain Routes
require base_path('src/Auth/Routes/api.php');
require base_path('src/Blog/Routes/api.php');
require base_path('src/Leads/Routes/api.php');
require base_path('src/Portfolio/Routes/api.php');
require base_path('src/Agents/Routes/api.php');

