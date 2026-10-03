<?php

declare(strict_types=1);

namespace Src\Auth\Services;

use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Src\Auth\Events\UserLoggedIn;
use Src\Auth\Models\User;

final readonly class AuthService
{
    /**
     * Authenticate user credentials and issue Sanctum token.
     *
     * @param array<string, mixed> $credentials
     * @return array{user: User, token: string}
     *
     * @throws ValidationException
     */
    public function authenticate(array $credentials, ?string $ipAddress = null): array
    {
        $email = strtolower(trim((string) ($credentials['email'] ?? '')));
        $password = (string) ($credentials['password'] ?? '');
        $deviceName = (string) ($credentials['device_name'] ?? 'web-portal');

        /** @var User|null $user */
        $user = User::query()->where('email', $email)->first();

        if ($user === null || !Hash::check($password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials do not match our records.'],
            ]);
        }

        if (!$user->is_active) {
            throw ValidationException::withMessages([
                'email' => ['Your account has been deactivated. Please contact an administrator.'],
            ]);
        }

        // Generate Sanctum bearer token with role abilities
        $token = $user->createToken($deviceName, [
            "role:{$user->role?->value}",
        ])->plainTextToken;

        // Dispatch EDA Event
        event(new UserLoggedIn($user, $ipAddress));

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    /**
     * Revoke current user's token.
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}
