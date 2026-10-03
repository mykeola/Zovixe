<?php

declare(strict_types=1);

namespace Src\Auth\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Src\Auth\Enums\UserRole;
use Src\Auth\Events\UserCreated;
use Src\Auth\Models\User;

final readonly class UserService
{
    /**
     * Get paginated list of users with optional role filtering.
     *
     * @param array<string, mixed> $filters
     */
    public function listUsers(array $filters = []): LengthAwarePaginator
    {
        $query = User::query()->orderBy('created_at', 'desc');

        if (!empty($filters['role'])) {
            $query->where('role', $filters['role']);
        }

        if (!empty($filters['search'])) {
            $search = '%' . trim((string) $filters['search']) . '%';
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', $search)
                  ->orWhere('email', 'like', $search);
            });
        }

        $perPage = isset($filters['per_page']) ? (int) $filters['per_page'] : 15;

        return $query->paginate($perPage);
    }

    /**
     * Create a new user with an assigned role.
     *
     * @param array<string, mixed> $payload
     * @param User|null $creator
     * @return User
     */
    public function createUser(array $payload, ?User $creator = null): User
    {
        return DB::transaction(function () use ($payload, $creator): User {
            $plainPassword = (string) $payload['password'];
            $roleValue = $payload['role'] instanceof UserRole
                ? $payload['role']->value
                : (string) $payload['role'];

            $user = User::query()->create([
                'name' => trim((string) $payload['name']),
                'email' => strtolower(trim((string) $payload['email'])),
                'password' => Hash::make($plainPassword),
                'role' => $roleValue,
                'is_active' => isset($payload['is_active']) ? (bool) $payload['is_active'] : true,
            ]);

            // Dispatch EDA event for asynchronous listeners (welcome email, audit log, etc.)
            event(new UserCreated($user, $plainPassword, $creator));

            return $user;
        });
    }

    /**
     * Update an existing user.
     *
     * @param User $user
     * @param array<string, mixed> $payload
     * @return User
     */
    public function updateUser(User $user, array $payload): User
    {
        return DB::transaction(function () use ($user, $payload): User {
            $dataToUpdate = [];

            if (isset($payload['name'])) {
                $dataToUpdate['name'] = trim((string) $payload['name']);
            }

            if (isset($payload['email'])) {
                $dataToUpdate['email'] = strtolower(trim((string) $payload['email']));
            }

            if (!empty($payload['password'])) {
                $dataToUpdate['password'] = Hash::make((string) $payload['password']);
            }

            if (isset($payload['role'])) {
                $dataToUpdate['role'] = $payload['role'] instanceof UserRole
                    ? $payload['role']->value
                    : (string) $payload['role'];
            }

            if (isset($payload['is_active'])) {
                $dataToUpdate['is_active'] = (bool) $payload['is_active'];
            }

            $user->update($dataToUpdate);

            return $user->fresh();
        });
    }

    /**
     * Delete a user account.
     */
    public function deleteUser(User $user): void
    {
        DB::transaction(function () use ($user): void {
            // Delete all Sanctum tokens before removing user
            $user->tokens()->delete();
            $user->delete();
        });
    }
}
