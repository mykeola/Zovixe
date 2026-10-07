<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('agent_provider_settings', function (Blueprint $table): void {
            $table->id();
            $table->string('provider')->unique(); // 'gemini', 'openrouter', 'custom'
            $table->text('api_key')->nullable();
            $table->string('model');
            $table->string('base_url')->nullable();
            $table->float('temperature')->default(0.7);
            $table->boolean('is_active')->default(false);
            $table->boolean('is_fallback')->default(false);
            $table->text('system_prompt')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('agent_provider_settings');
    }
};
