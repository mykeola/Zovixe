<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Src\Auth\Events\UserCreated;
use Src\Auth\Listeners\SendWelcomeCredentialsNotification;
use Src\Blog\Listeners\LogBlogPostActivity;
use Src\Blog\Models\BlogPost;
use Src\Blog\Policies\BlogPostPolicy;
use Src\Leads\Listeners\LogLeadActivity;

final class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Load Modular Monolith Domain Migrations
        $this->loadMigrationsFrom([
            base_path('src/Auth/Migrations'),
            base_path('src/Blog/Migrations'),
            base_path('src/Leads/Migrations'),
            base_path('src/Portfolio/Migrations'),
            base_path('src/Agents/Migrations'),
        ]);

        // Register Domain Policies
        Gate::policy(BlogPost::class, BlogPostPolicy::class);

        // Register EDA Listeners & Event Subscribers
        Event::subscribe(LogBlogPostActivity::class);
        Event::subscribe(LogLeadActivity::class);
        Event::listen(UserCreated::class, SendWelcomeCredentialsNotification::class);
    }
}
