<?php

declare(strict_types=1);

namespace Src\Blog\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Enum;
use Src\Blog\Enums\PostStatus;

final class UpdateBlogPostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        return $user !== null && ($user->isAdmin() || $user->isContentWriter());
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $postId = $this->route('post')?->id ?? $this->route('id');

        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => [
                'sometimes',
                'nullable',
                'string',
                'max:255',
                Rule::unique('blog_posts', 'slug')->ignore($postId),
            ],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['sometimes', 'required', 'string'],
            'featured_image' => ['nullable', 'string', 'max:1000'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['sometimes', 'required', new Enum(PostStatus::class)],
            'published_at' => ['nullable', 'date'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'has_freebie' => ['nullable', 'boolean'],
            'freebie_title' => ['nullable', 'string', 'max:255'],
            'freebie_description' => ['nullable', 'string', 'max:1000'],
            'freebie_file_path' => ['nullable', 'string', 'max:1000'],
            'freebie_file_name' => ['nullable', 'string', 'max:255'],
            'freebie_button_cta' => ['nullable', 'string', 'max:100'],
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Post title cannot be empty.',
            'slug.unique' => 'A post with this URL slug already exists.',
            'content.required' => 'Post content cannot be empty.',
        ];
    }
}
