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
            if (!Schema::hasColumn('leads', 'source')) {
                $table->string('source', 100)->nullable()->after('is_completed');
            }
            if (!Schema::hasColumn('leads', 'medium')) {
                $table->string('medium', 100)->nullable()->after('source');
            }
            if (!Schema::hasColumn('leads', 'campaign')) {
                $table->string('campaign', 255)->nullable()->after('medium');
            }
            if (!Schema::hasColumn('leads', 'referrer_url')) {
                $table->text('referrer_url')->nullable()->after('campaign');
            }
            if (!Schema::hasColumn('leads', 'landing_page')) {
                $table->string('landing_page', 2048)->nullable()->after('referrer_url');
            }
            if (!Schema::hasColumn('leads', 'conversion_point')) {
                $table->string('conversion_point', 255)->nullable()->after('landing_page');
            }
            if (!Schema::hasColumn('leads', 'initial_action')) {
                $table->string('initial_action', 255)->nullable()->after('conversion_point');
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
                'source',
                'medium',
                'campaign',
                'referrer_url',
                'landing_page',
                'conversion_point',
                'initial_action',
            ]);
        });
    }
};
