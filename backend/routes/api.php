<?php

declare(strict_types=1);

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Modular Monolith Domain Routes
require base_path('src/Leads/Routes/api.php');
require base_path('src/Portfolio/Routes/api.php');
