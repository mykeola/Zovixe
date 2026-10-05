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
        if (!Schema::hasTable('lead_activities')) {
            Schema::create('lead_activities', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('lead_id')->constrained('leads')->cascadeOnDelete();
                $table->string('activity_type', 100);
                $table->string('title', 255);
                $table->text('description')->nullable();
                $table->string('page_url', 2048)->nullable();
                $table->text('referrer_url')->nullable();
                $table->string('source', 100)->nullable();
                $table->json('metadata')->nullable();
                $table->timestamps();

                $table->index(['lead_id', 'created_at']);
                $table->index('activity_type');
                $table->index('source');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lead_activities');
    }
};
