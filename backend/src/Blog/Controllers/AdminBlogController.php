<?php

declare(strict_types=1);

namespace Src\Blog\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Src\Auth\Models\User;
use Src\Blog\Models\BlogPost;
use Src\Blog\Requests\StoreBlogPostRequest;
use Src\Blog\Requests\UpdateBlogPostRequest;
use Src\Blog\Requests\UploadBlogImageRequest;
use Src\Blog\Requests\UploadFreebieRequest;
use Src\Blog\Resources\BlogPostResource;
use Src\Blog\Services\BlogPostService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class AdminBlogController
{
    /**
     * List all blog posts (including drafts and scheduled).
     */
    public function index(Request $request, BlogPostService $blogService): JsonResponse
    {
        try {
            $posts = $blogService->listPosts($request->all(), adminView: true);

            return response()->json([
                'success' => true,
                'message' => 'Admin blog posts retrieved successfully.',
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
                'message' => 'Failed to retrieve blog posts.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Create a new blog post.
     */
    public function store(StoreBlogPostRequest $request, BlogPostService $blogService): JsonResponse
    {
        try {
            /** @var User $author */
            $author = $request->user();
            $post = $blogService->createPost($request->validated(), $author);

            return response()->json([
                'success' => true,
                'message' => "Blog post '{$post->title}' created successfully.",
                'data' => new BlogPostResource($post),
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create blog post.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Show single post details for edit.
     */
    public function show(BlogPost $post): JsonResponse
    {
        $post->load('author');

        return response()->json([
            'success' => true,
            'message' => 'Blog post details retrieved.',
            'data' => new BlogPostResource($post),
        ], Response::HTTP_OK);
    }

    /**
     * Update an existing blog post.
     */
    public function update(UpdateBlogPostRequest $request, BlogPost $post, BlogPostService $blogService): JsonResponse
    {
        try {
            $updatedPost = $blogService->updatePost($post, $request->validated());

            return response()->json([
                'success' => true,
                'message' => "Blog post '{$updatedPost->title}' updated successfully.",
                'data' => new BlogPostResource($updatedPost),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update blog post.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Delete a blog post.
     */
    public function destroy(Request $request, BlogPost $post, BlogPostService $blogService): JsonResponse
    {
        try {
            $title = $post->title;
            $blogService->deletePost($post);

            return response()->json([
                'success' => true,
                'message' => "Blog post '{$title}' has been permanently deleted.",
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete blog post.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Upload an image asset for blog posts.
     */
    public function uploadImage(UploadBlogImageRequest $request, BlogPostService $blogService): JsonResponse
    {
        try {
            $file = $request->file('image');
            $url = $blogService->uploadImage($file);

            return response()->json([
                'success' => true,
                'message' => 'Image uploaded successfully.',
                'data' => [
                    'url' => $url,
                ],
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to upload blog image.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Upload a downloadable freebie document asset (PDF, ZIP, DOCX).
     */
    public function uploadFreebie(UploadFreebieRequest $request, BlogPostService $blogService): JsonResponse
    {
        try {
            $file = $request->file('file');
            $data = $blogService->uploadFreebie($file);

            return response()->json([
                'success' => true,
                'message' => 'Freebie resource file uploaded successfully.',
                'data' => $data,
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to upload freebie resource.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
