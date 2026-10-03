<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Auth\Controllers\AdminUserController;
use Src\Auth\Controllers\AuthController;

Route::prefix('v1')->group(function (): void {
    // Public Auth Routes
    Route::post('/auth/login', [AuthController::class, 'login'])->name('api.v1.auth.login');

    // Protected Auth Routes
    Route::middleware('auth:sanctum')->group(function (): void {
        Route::get('/auth/me', [AuthController::class, 'me'])->name('api.v1.auth.me');
        Route::post('/auth/logout', [AuthController::class, 'logout'])->name('api.v1.auth.logout');

        // Admin-only User Management Routes
        Route::middleware('role:admin')->prefix('admin/users')->group(function (): void {
            Route::get('/', [AdminUserController::class, 'index'])->name('api.v1.admin.users.index');
            Route::post('/', [AdminUserController::class, 'store'])->name('api.v1.admin.users.store');
            Route::get('/{user}', [AdminUserController::class, 'show'])->name('api.v1.admin.users.show');
            Route::put('/{user}', [AdminUserController::class, 'update'])->name('api.v1.admin.users.update');
            Route::delete('/{user}', [AdminUserController::class, 'destroy'])->name('api.v1.admin.users.destroy');
        });
    });
});
