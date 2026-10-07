<?php

declare(strict_types=1);

namespace Src\Agents\Providers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Src\Agents\Contracts\LlmProviderInterface;
use Src\Agents\DTOs\LlmResponseDto;
use Throwable;

final class GeminiProvider implements LlmProviderInterface
{
    public function __construct(
        private readonly ?string $apiKey = null,
        private readonly string $defaultModel = 'gemini-1.5-flash',
    ) {}

    public function getName(): string
    {
        return 'gemini';
    }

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
    ): LlmResponseDto {
        $apiKey = $this->apiKey ?: config('services.gemini.api_key', env('GEMINI_API_KEY'));

        if (empty($apiKey)) {
            return new LlmResponseDto(
                content: '',
                isSuccess: false,
                errorMessage: 'Gemini API key is not configured.'
            );
        }

        $activeModel = !empty($model) ? $model : $this->defaultModel;
        $url = "https://generativelanguage.googleapis.com/v1beta/models/{$activeModel}:generateContent?key={$apiKey}";

        // Format contents for Gemini
        $contents = [];
        foreach ($messages as $msg) {
            $role = ($msg['role'] ?? 'user') === 'assistant' ? 'model' : 'user';
            $text = $msg['content'] ?? '';
            if (!empty($text)) {
                $contents[] = [
                    'role' => $role,
                    'parts' => [
                        ['text' => $text],
                    ],
                ];
            }
        }

        $payload = [
            'contents' => $contents,
            'generationConfig' => [
                'temperature' => $temperature,
                'maxOutputTokens' => 1500,
            ],
        ];

        if (!empty($systemPrompt)) {
            $payload['systemInstruction'] = [
                'parts' => [
                    ['text' => $systemPrompt],
                ],
            ];
        }

        // Format function declarations if tools provided
        if (!empty($tools)) {
            $declarations = [];
            foreach ($tools as $t) {
                $declarations[] = [
                    'name' => $t['name'],
                    'description' => $t['description'] ?? '',
                    'parameters' => $t['parameters'] ?? ['type' => 'OBJECT', 'properties' => []],
                ];
            }
            $payload['tools'] = [
                ['functionDeclarations' => $declarations],
            ];
        }

        try {
            $response = Http::timeout(25)
                ->asJson()
                ->post($url, $payload);

            if ($response->failed()) {
                $err = $response->json('error.message') ?? $response->body();
                Log::warning('Gemini API request failed', ['error' => $err, 'status' => $response->status()]);
                return new LlmResponseDto(
                    content: '',
                    provider: 'gemini',
                    model: $activeModel,
                    isSuccess: false,
                    errorMessage: "Gemini Error: {$err}"
                );
            }

            $json = $response->json();
            $candidate = $json['candidates'][0] ?? null;

            if (!$candidate) {
                return new LlmResponseDto(
                    content: '',
                    provider: 'gemini',
                    model: $activeModel,
                    isSuccess: false,
                    errorMessage: 'Gemini returned no response candidates.'
                );
            }

            $parts = $candidate['content']['parts'] ?? [];
            $textParts = [];
            $toolCalls = [];

            foreach ($parts as $part) {
                if (isset($part['text'])) {
                    $textParts[] = $part['text'];
                }
                if (isset($part['functionCall'])) {
                    $toolCalls[] = [
                        'name' => $part['functionCall']['name'] ?? '',
                        'arguments' => $part['functionCall']['args'] ?? [],
                    ];
                }
            }

            $tokensUsed = $json['usageMetadata']['totalTokenCount'] ?? 0;

            return new LlmResponseDto(
                content: implode("\n", $textParts),
                toolCalls: $toolCalls,
                provider: 'gemini',
                model: $activeModel,
                tokensUsed: $tokensUsed,
                isSuccess: true
            );
        } catch (Throwable $e) {
            Log::error('Gemini Provider Exception', ['exception' => $e->getMessage()]);
            return new LlmResponseDto(
                content: '',
                provider: 'gemini',
                model: $activeModel,
                isSuccess: false,
                errorMessage: $e->getMessage()
            );
        }
    }
}
