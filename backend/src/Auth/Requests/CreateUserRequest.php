<?php

declare(strict_types=1);

namespace Src\Auth\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;
use Src\Auth\Enums\UserRole;

final class CreateUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() === true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role' => ['required', new Enum(UserRole::class)],
            'is_active' => ['nullable', 'boolean'],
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
            'name.required' => 'The full name of the user is required.',
            'email.required' => 'User email address is required.',
            'email.email' => 'Please specify a valid email address.',
            'email.unique' => 'A user account with this email address already exists.',
            'password.required' => 'A temporary or permanent password is required.',
            'password.min' => 'Password must be at least 8 characters long for security.',
            'role.required' => 'A role must be assigned to the user.',
        ];
    }
}
