<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Src\Auth\Enums\UserRole;
use Src\Auth\Models\User;

final class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Super Admin
        User::query()->updateOrCreate(
            ['email' => 'admin@zovixe.com'],
            [
                'name' => 'Michael Oladimeji',
                'password' => Hash::make('You are the all sufficient God'),
                'role' => UserRole::ADMIN->value,
                'is_active' => true,
            ]
        );

        // 2. Content Writer
        User::query()->updateOrCreate(
            ['email' => 'writer@zovixe.com'],
            [
                'name' => 'Maya Lin (Content Writer)',
                'password' => Hash::make('Yahweh09@'),
                'role' => UserRole::CONTENT_WRITER->value,
                'is_active' => true,
            ]
        );

        // 3. Personal Assistant
        User::query()->updateOrCreate(
            ['email' => 'assistant@zovixe.com'],
            [
                'name' => 'Jordan Reed (Personal Assistant)',
                'password' => Hash::make('Yahweh09@'),
                'role' => UserRole::PERSONAL_ASSISTANT->value,
                'is_active' => true,
            ]
        );
    }
}
