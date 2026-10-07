<?php

declare(strict_types=1);

namespace Src\Agents\DTOs;

final readonly class LlmResponseDto
{
    /**
     * @param array<int, array<string, mixed>> $toolCalls
     */
    public function __construct(
        public string $content,
        public array $toolCalls = [],
        public string $provider = 'unknown',
        public string $model = 'unknown',
        public int $tokensUsed = 0,
        public bool $isSuccess = true,
        public ?string $errorMessage = null,
    ) {}

    public function hasToolCalls(): bool
    {
        return !empty($this->toolCalls);
    }
}
