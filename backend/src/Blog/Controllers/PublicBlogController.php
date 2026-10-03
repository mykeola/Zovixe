<?php

declare(strict_types=1);

namespace Src\Blog\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Src\Blog\Requests\ClaimFreebieRequest;
use Src\Blog\Resources\BlogPostResource;
use Src\Blog\Services\BlogPostService;
use Src\Leads\Services\LeadService;
use Symfony\Component\HttpFoundation\JsonResponse as SymfonyJsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

final readonly class PublicBlogController
{
    /**
     * List all published blog posts.
     */
    public function index(Request $request, BlogPostService $blogService): JsonResponse
    {
        try {
            $posts = $blogService->listPosts($request->all(), adminView: false);

            return response()->json([
                'success' => true,
                'message' => 'Published articles retrieved successfully.',
                'data' => BlogPostResource::collection($posts->items()),
                'meta' => [
                    'current_page' => $posts->currentPage(),
                    'last_page' => $posts->lastPage(),
                    'per_page' => $posts->perPage(),
                    'total' => $posts->total(),
                ],
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load blog posts.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * View a single published blog post by slug.
     */
    public function show(string $slug, BlogPostService $blogService): JsonResponse
    {
        try {
            $post = $blogService->getPostBySlug($slug);

            if ($post === null) {
                return response()->json([
                    'success' => false,
                    'message' => "The requested article '{$slug}' was not found or is no longer published.",
                ], Response::HTTP_NOT_FOUND);
            }

            return response()->json([
                'success' => true,
                'message' => 'Blog article retrieved successfully.',
                'data' => new BlogPostResource($post),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving blog post.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Gated freebie claim: client submits name and email,
     * record is saved into Leads CRM, and download URL is returned.
     */
    public function claimFreebie(
        ClaimFreebieRequest $request,
        string $slug,
        BlogPostService $blogService,
        LeadService $leadService
    ): JsonResponse {
        try {
            $post = $blogService->getPostBySlug($slug);

            if ($post === null || !$post->has_freebie || empty($post->freebie_file_path)) {
                return response()->json([
                    'success' => false,
                    'message' => 'No downloadable resource is available for this article.',
                ], Response::HTTP_NOT_FOUND);
            }

            $validated = $request->validated();
            $result = $blogService->claimFreebie($post, $validated, $leadService);

            return response()->json([
                'success' => true,
                'message' => "Resource unlocked! A copy has also been dispatched to {$validated['email']}.",
                'data' => $result,
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to claim freebie resource at this time.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Stream download the claimed resource file directly.
     */
    public function downloadFreebie(
        string $slug,
        BlogPostService $blogService
    ): StreamedResponse|JsonResponse {
        try {
            $post = $blogService->getPostBySlug($slug);

            if ($post === null || !$post->has_freebie || empty($post->freebie_file_path)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Resource not found.',
                ], Response::HTTP_NOT_FOUND);
            }

            if (!Storage::disk('public')->exists($post->freebie_file_path)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Resource file is temporarily unavailable.',
                ], Response::HTTP_NOT_FOUND);
            }

            $fileName = $post->freebie_file_name ?: 'resource.pdf';

            return Storage::disk('public')->download($post->freebie_file_path, $fileName);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Error downloading resource.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
