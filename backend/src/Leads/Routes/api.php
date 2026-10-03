<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Leads\Controllers\AdminLeadController;
use Src\Leads\Controllers\LeadController;

Route::prefix('v1')->group(function (): void {
    // Public Lead consultation submission & qualification
    Route::post('/leads', [LeadController::class, 'store'])->name('api.v1.leads.store');
    Route::patch('/leads/{lead}/qualify', [LeadController::class, 'qualify'])->name('api.v1.leads.qualify');

    // Authenticated Lead Management (Admin & Personal Assistant only)
    Route::middleware(['auth:sanctum', 'role:admin,personal_assistant'])->prefix('admin/leads')->group(function (): void {
        Route::get('/', [AdminLeadController::class, 'index'])->name('api.v1.admin.leads.index');
        Route::post('/', [AdminLeadController::class, 'store'])->name('api.v1.admin.leads.store');
        Route::get('/{lead}', [AdminLeadController::class, 'show'])->name('api.v1.admin.leads.show');
        Route::put('/{lead}', [AdminLeadController::class, 'update'])->name('api.v1.admin.leads.update');
        Route::delete('/{lead}', [AdminLeadController::class, 'destroy'])->name('api.v1.admin.leads.destroy');
        Route::post('/{lead}/outreach', [AdminLeadController::class, 'logOutreach'])->name('api.v1.admin.leads.outreach');
    });
});
