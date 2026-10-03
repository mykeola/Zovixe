<?php

declare(strict_types=1);

namespace Src\Auth\Enums;

enum UserRole: string
{
    case ADMIN = 'admin';
    case CONTENT_WRITER = 'content_writer';
    case PERSONAL_ASSISTANT = 'personal_assistant';

    /**
     * Get all enum string values.
     *
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }

    /**
     * Get a human-readable title.
     */
    public function label(): string
    {
        return match ($this) {
            self::ADMIN => 'Administrator',
            self::CONTENT_WRITER => 'Content Writer',
            self::PERSONAL_ASSISTANT => 'Personal Assistant',
        };
    }
}
