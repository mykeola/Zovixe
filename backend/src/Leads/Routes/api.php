<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Leads\Controllers\LeadController;

Route::prefix('v1')->group(function (): void {
    Route::post('/leads', [LeadController::class, 'store'])->name('api.v1.leads.store');
});
