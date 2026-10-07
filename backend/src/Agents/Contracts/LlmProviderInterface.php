<?php

declare(strict_types=1);

namespace Src\Agents\Contracts;

use Src\Agents\DTOs\LlmResponseDto;

interface LlmProviderInterface
{
    public function getName(): string;

    /**
     * @param array<int, array<string, mixed>> $messages
     * @param array<int, array<string, mixed>> $tools
     */
    public function sendMessage(
        array $messages,
        array $tools = [],
        string $model = '',
        float $temperature = 0.7,
        ?string $systemPrompt = null
    ): LlmResponseDto;
}
