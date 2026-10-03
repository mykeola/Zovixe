<?php

declare(strict_types=1);

namespace Src\Blog\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class UploadFreebieRequest extends FormRequest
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
        return [
            'file' => ['required', 'file', 'mimes:pdf,zip,doc,docx', 'max:25600'],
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
            'file.required' => 'Please select a resource document or archive to upload.',
            'file.mimes' => 'Resource must be a PDF, ZIP, DOC, or DOCX document.',
            'file.max' => 'File size cannot exceed 25MB.',
        ];
    }
}
