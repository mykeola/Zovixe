<?php

declare(strict_types=1);

namespace Src\Blog\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class UploadBlogImageRequest extends FormRequest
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
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'image' => ['required', 'file', 'image', 'mimes:jpeg,png,jpg,webp,svg', 'max:5120'], // 5MB max
        ];
    }

    /**
     * Custom explicit error feedback.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'image.required' => 'Please select an image file to upload.',
            'image.image' => 'The uploaded file must be a valid image.',
            'image.mimes' => 'Unsupported image format. Allowed formats are JPEG, PNG, JPG, WEBP, and SVG.',
            'image.max' => 'The uploaded image exceeds the maximum permitted size of 5MB.',
        ];
    }
}
