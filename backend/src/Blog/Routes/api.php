<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Src\Blog\Controllers\AdminBlogController;
use Src\Blog\Controllers\PublicBlogController;

Route::prefix('v1')->group(function (): void {
    // Public Blog endpoints
    Route::get('/blog/posts', [PublicBlogController::class, 'index'])->name('api.v1.blog.posts.index');
    Route::get('/blog/posts/{slug}', [PublicBlogController::class, 'show'])->name('api.v1.blog.posts.show');
    Route::post('/blog/posts/{slug}/claim-freebie', [PublicBlogController::class, 'claimFreebie'])->name('api.v1.blog.posts.claim-freebie');
    Route::get('/blog/posts/{slug}/download-freebie', [PublicBlogController::class, 'downloadFreebie'])->name('api.v1.blog.posts.download-freebie');

    // Authenticated Blog Management (Admin & Content Writer only)
    Route::middleware(['auth:sanctum', 'role:admin,content_writer'])->prefix('admin/blog')->group(function (): void {
        Route::get('/posts', [AdminBlogController::class, 'index'])->name('api.v1.admin.blog.posts.index');
        Route::post('/posts', [AdminBlogController::class, 'store'])->name('api.v1.admin.blog.posts.store');
        Route::post('/upload-image', [AdminBlogController::class, 'uploadImage'])->name('api.v1.admin.blog.upload-image');
        Route::post('/upload-freebie', [AdminBlogController::class, 'uploadFreebie'])->name('api.v1.admin.blog.upload-freebie');
        Route::get('/posts/{post}', [AdminBlogController::class, 'show'])->name('api.v1.admin.blog.posts.show');
        Route::put('/posts/{post}', [AdminBlogController::class, 'update'])->name('api.v1.admin.blog.posts.update');
        Route::delete('/posts/{post}', [AdminBlogController::class, 'destroy'])->name('api.v1.admin.blog.posts.destroy');
    });
});
