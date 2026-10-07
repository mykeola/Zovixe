<?php

declare(strict_types=1);

namespace Src\Agents\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Src\Agents\Requests\ChatRequest;
use Src\Agents\Requests\UpdateProviderSettingRequest;
use Src\Agents\Services\AgentOrchestratorService;
use Throwable;

final class AdminAgentController
{
    /**
     * Admin internal copilot chat endpoint.
     */
    public function copilot(ChatRequest $request, AgentOrchestratorService $orchestrator): JsonResponse
    {
        $validated = $request->validated();
        $user = $request->user();

        try {
            $result = $orchestrator->chat(
                sessionId: (string) $validated['session_id'],
                message: (string) $validated['message'],
                mode: 'admin_copilot',
                userId: $user ? (int) $user->id : null
            );

            return response()->json([
                'success' => true,
                'data' => $result,
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => 'Admin copilot encountered an error.',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }

    /**
     * List all provider configurations.
     */
    public function getProviders(AgentOrchestratorService $orchestrator): JsonResponse
    {
        $settings = $orchestrator->getProviderSettings();

        // Mask API keys for security
        $masked = array_map(function (array $s) {
            if (!empty($s['api_key'])) {
                $len = strlen($s['api_key']);
                $s['has_key'] = true;
                $s['api_key_masked'] = $len > 8 ? substr($s['api_key'], 0, 4) . '...' . substr($s['api_key'], -4) : '••••••••';
            } else {
                $s['has_key'] = false;
                $s['api_key_masked'] = null;
            }
            unset($s['api_key']);
            return $s;
        }, $settings);

        return response()->json([
            'success' => true,
            'data' => $masked,
        ]);
    }

    /**
     * Update a provider's settings.
     */
    public function updateProvider(string $provider, UpdateProviderSettingRequest $request, AgentOrchestratorService $orchestrator): JsonResponse
    {
        $validated = $request->validated();

        try {
            $updated = $orchestrator->updateProviderSetting($provider, $validated);

            return response()->json([
                'success' => true,
                'message' => "Settings for {$provider} updated successfully.",
                'data' => [
                    'provider' => $updated->provider,
                    'model' => $updated->model,
                    'is_active' => $updated->is_active,
                    'is_fallback' => $updated->is_fallback,
                    'has_key' => !empty($updated->api_key),
                ],
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => "Failed to update {$provider}: " . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Test live connection to a provider.
     */
    public function testProvider(string $provider, AgentOrchestratorService $orchestrator): JsonResponse
    {
        $res = $orchestrator->testProviderConnection($provider);

        return response()->json($res, $res['success'] ? 200 : 422);
    }
}
