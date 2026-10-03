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
            if (!Schema::hasColumn('leads', 'phone')) {
                $table->string('phone', 50)->nullable()->after('email');
            }
            if (!Schema::hasColumn('leads', 'outreach_notes')) {
                $table->text('outreach_notes')->nullable()->after('message');
            }
            if (!Schema::hasColumn('leads', 'contact_channel')) {
                $table->string('contact_channel', 50)->nullable()->after('outreach_notes');
            }
            if (!Schema::hasColumn('leads', 'last_contacted_at')) {
                $table->timestamp('last_contacted_at')->nullable()->after('contact_channel');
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
                'phone',
                'outreach_notes',
                'contact_channel',
                'last_contacted_at',
            ]);
        });
    }
};
