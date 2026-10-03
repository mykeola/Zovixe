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
        Schema::table('blog_posts', function (Blueprint $table): void {
            $table->boolean('has_freebie')->default(false)->after('meta_description');
            $table->string('freebie_title', 255)->nullable()->after('has_freebie');
            $table->text('freebie_description')->nullable()->after('freebie_title');
            $table->string('freebie_file_path', 1000)->nullable()->after('freebie_description');
            $table->string('freebie_file_name', 255)->nullable()->after('freebie_file_path');
            $table->string('freebie_button_cta', 100)->nullable()->after('freebie_file_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('blog_posts', function (Blueprint $table): void {
            $table->dropColumn([
                'has_freebie',
                'freebie_title',
                'freebie_description',
                'freebie_file_path',
                'freebie_file_name',
                'freebie_button_cta',
            ]);
        });
    }
};
