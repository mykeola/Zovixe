<?php

declare(strict_types=1);

namespace Src\Agents\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class ChatRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'session_id' => ['required', 'string', 'max:120'],
            'message' => ['required', 'string', 'max:2500'],
            'mode' => ['nullable', 'string', 'in:visitor_sales,admin_copilot'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'session_id.required' => 'Session ID is required to maintain conversation continuity.',
            'message.required' => 'Message content cannot be blank.',
            'message.max' => 'Message is too long. Please shorten your inquiry to under 2500 characters.',
        ];
    }
}
