<?php

declare(strict_types=1);

namespace Src\Agents\Controllers;

use Illuminate\Http\JsonResponse;
use Src\Agents\Requests\ChatRequest;
use Src\Agents\Services\AgentOrchestratorService;
use Throwable;

final class AgentChatController
{
    /**
     * Public chat endpoint for website visitors.
     */
    public function __invoke(ChatRequest $request, AgentOrchestratorService $orchestrator): JsonResponse
    {
        $validated = $request->validated();

        try {
            $result = $orchestrator->chat(
                sessionId: (string) $validated['session_id'],
                message: (string) $validated['message'],
                mode: (string) ($validated['mode'] ?? 'visitor_sales'),
                userId: null
            );

            return response()->json([
                'success' => true,
                'data' => $result,
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => 'Agent service temporarily unavailable. Please try again shortly.',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }
}
