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
        Schema::table('leads', function (Blueprint $table): void {
            if (!Schema::hasColumn('leads', 'website')) {
                $table->string('website', 255)->nullable()->after('company');
            }
            if (!Schema::hasColumn('leads', 'business_model')) {
                $table->string('business_model', 100)->nullable()->after('website');
            }
            if (!Schema::hasColumn('leads', 'team_size')) {
                $table->string('team_size', 50)->nullable()->after('business_model');
            }
            if (!Schema::hasColumn('leads', 'revenue_range')) {
                $table->string('revenue_range', 100)->nullable()->after('team_size');
            }
            if (!Schema::hasColumn('leads', 'primary_bottleneck')) {
                $table->string('primary_bottleneck', 255)->nullable()->after('revenue_range');
            }
            if (!Schema::hasColumn('leads', 'tech_stack')) {
                $table->json('tech_stack')->nullable()->after('primary_bottleneck');
            }
            if (!Schema::hasColumn('leads', 'budget_range')) {
                $table->string('budget_range', 100)->nullable()->after('tech_stack');
            }
            if (!Schema::hasColumn('leads', 'timeline')) {
                $table->string('timeline', 100)->nullable()->after('budget_range');
            }
            if (!Schema::hasColumn('leads', 'target_roi')) {
                $table->text('target_roi')->nullable()->after('timeline');
            }
            if (!Schema::hasColumn('leads', 'qualification_step')) {
                $table->unsignedTinyInteger('qualification_step')->default(1)->after('status');
            }
            if (!Schema::hasColumn('leads', 'is_completed')) {
                $table->boolean('is_completed')->default(false)->after('qualification_step');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('leads', function (Blueprint $table): void {
            $table->dropColumn([
                'website',
                'business_model',
                'team_size',
                'revenue_range',
                'primary_bottleneck',
                'tech_stack',
                'budget_range',
                'timeline',
                'target_roi',
                'qualification_step',
                'is_completed',
            ]);
        });
    }
};
