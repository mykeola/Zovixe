<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Portfolio\Controllers\PortfolioController;

Route::prefix('v1')->group(function (): void {
    Route::get('/projects', [PortfolioController::class, 'index'])->name('api.v1.projects.index');
});
