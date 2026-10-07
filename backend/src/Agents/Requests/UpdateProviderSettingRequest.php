<?php

declare(strict_types=1);

namespace Src\Agents\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class UpdateProviderSettingRequest extends FormRequest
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
            'api_key' => ['nullable', 'string', 'max:500'],
            'model' => ['required', 'string', 'max:120'],
            'base_url' => ['nullable', 'string', 'max:255'],
            'temperature' => ['nullable', 'numeric', 'min:0', 'max:2'],
            'is_active' => ['nullable', 'boolean'],
            'is_fallback' => ['nullable', 'boolean'],
        ];
    }
}
