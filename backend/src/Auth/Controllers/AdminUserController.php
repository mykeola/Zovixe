<?php

declare(strict_types=1);

namespace Src\Auth\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Src\Auth\Models\User;
use Src\Auth\Requests\CreateUserRequest;
use Src\Auth\Requests\UpdateUserRequest;
use Src\Auth\Resources\UserResource;
use Src\Auth\Services\UserService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class AdminUserController
{
    /**
     * List all users with pagination and filtering.
     */
    public function index(Request $request, UserService $userService): JsonResponse
    {
        try {
            $users = $userService->listUsers($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Users retrieved successfully.',
                'data' => UserResource::collection($users->items()),
                'meta' => [
                    'current_page' => $users->currentPage(),
                    'last_page' => $users->lastPage(),
                    'per_page' => $users->perPage(),
                    'total' => $users->total(),
                ],
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve users.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Create a new team member user.
     */
    public function store(CreateUserRequest $request, UserService $userService): JsonResponse
    {
        try {
            /** @var User $creator */
            $creator = $request->user();
            $user = $userService->createUser($request->validated(), $creator);

            return response()->json([
                'success' => true,
                'message' => "User account for '{$user->name}' created successfully.",
                'data' => new UserResource($user),
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create user account.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Show user details.
     */
    public function show(User $user): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => 'User details retrieved.',
            'data' => new UserResource($user),
        ], Response::HTTP_OK);
    }

    /**
     * Update an existing user.
     */
    public function update(UpdateUserRequest $request, User $user, UserService $userService): JsonResponse
    {
        try {
            $updatedUser = $userService->updateUser($user, $request->validated());

            return response()->json([
                'success' => true,
                'message' => "User account '{$updatedUser->name}' updated successfully.",
                'data' => new UserResource($updatedUser),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update user account.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Delete a user account.
     */
    public function destroy(Request $request, User $user, UserService $userService): JsonResponse
    {
        try {
            if ($request->user()?->id === $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You cannot delete your own administrator account.',
                ], Response::HTTP_UNPROCESSABLE_ENTITY);
            }

            $userName = $user->name;
            $userService->deleteUser($user);

            return response()->json([
                'success' => true,
                'message' => "User account '{$userName}' has been deleted successfully.",
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete user account.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
