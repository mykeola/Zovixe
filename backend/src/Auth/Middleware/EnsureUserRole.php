<?php

declare(strict_types=1);

namespace Src\Auth\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final class EnsureUserRole
{
    /**
     * Handle an incoming request and ensure user has authorized role.
     *
     * @param Request $request
     * @param Closure $next
     * @param string ...$roles
     * @return Response
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if ($user === null) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please log in to proceed.',
            ], Response::HTTP_UNAUTHORIZED);
        }

        if (!$user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Account is inactive. Please contact system administrator.',
            ], Response::HTTP_FORBIDDEN);
        }

        $userRole = $user->role?->value ?? (string) $user->role;

        // Admin always has access to everything
        if ($userRole === 'admin') {
            return $next($request);
        }

        if (!in_array($userRole, $roles, true)) {
            $formattedRoles = implode(', ', $roles);
            return response()->json([
                'success' => false,
                'message' => "Access denied. This action requires one of the following roles: [{$formattedRoles}]. Your current role is [{$userRole}].",
            ], Response::HTTP_FORBIDDEN);
        }

        return $next($request);
    }
}
