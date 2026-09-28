<?php

declare(strict_types=1);

namespace Src\Portfolio\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Src\Portfolio\Resources\ProjectResource;
use Src\Portfolio\Services\PortfolioService;
use Symfony\Component\HttpFoundation\Response;

final readonly class PortfolioController
{
    /**
     * Display a listing of portfolio projects.
     */
    public function index(Request $request, PortfolioService $portfolioService): JsonResponse
    {
        $category = $request->query('category');
        $categoryFilter = is_string($category) ? trim($category) : null;

        $projects = $portfolioService->getProjects($categoryFilter);

        return response()->json([
            'success' => true,
            'data' => ProjectResource::collection($projects),
        ], Response::HTTP_OK);
    }
}
