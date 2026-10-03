<?php

declare(strict_types=1);

namespace Src\Auth\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Src\Auth\Models\User;
use Src\Auth\Requests\LoginRequest;
use Src\Auth\Resources\AuthTokenResource;
use Src\Auth\Resources\UserResource;
use Src\Auth\Services\AuthService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class AuthController
{
    /**
     * Authenticate user credentials and return Sanctum Bearer token.
     */
    public function login(LoginRequest $request, AuthService $authService): JsonResponse
    {
        try {
            $authData = $authService->authenticate(
                $request->validated(),
                $request->ip()
            );

            return response()->json([
                'success' => true,
                'message' => 'Authentication successful.',
                'data' => new AuthTokenResource($authData['user'], $authData['token']),
            ], Response::HTTP_OK);
        } catch (ValidationException $exception) {
            return response()->json([
                'success' => false,
                'message' => $exception->getMessage(),
                'errors' => $exception->errors(),
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'An unexpected error occurred during authentication.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Retrieve the currently authenticated user.
     */
    public function me(Request $request): JsonResponse
    {
        /** @var User|null $user */
        $user = $request->user();

        if ($user === null) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated session.',
            ], Response::HTTP_UNAUTHORIZED);
        }

        return response()->json([
            'success' => true,
            'message' => 'User profile retrieved successfully.',
            'data' => new UserResource($user),
        ], Response::HTTP_OK);
    }

    /**
     * Invalidate the current session token.
     */
    public function logout(Request $request, AuthService $authService): JsonResponse
    {
        try {
            /** @var User $user */
            $user = $request->user();
            $authService->logout($user);

            return response()->json([
                'success' => true,
                'message' => 'Logged out successfully.',
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to complete logout.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
