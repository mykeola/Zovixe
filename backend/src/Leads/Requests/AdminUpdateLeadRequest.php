<?php

declare(strict_types=1);

namespace Src\Leads\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class AdminUpdateLeadRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        return $user !== null && ($user->isAdmin() || $user->isPersonalAssistant());
    }

    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'string', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'company' => ['nullable', 'string', 'max:255'],
            'service_interest' => ['nullable', 'string', 'max:255'],
            'message' => ['nullable', 'string'],
            'status' => ['sometimes', 'string', 'in:new,contacted,in_progress,qualified,proposal_sent,closed_won,closed_lost'],
            'outreach_notes' => ['nullable', 'string'],
            'contact_channel' => ['nullable', 'string', 'in:email,phone,linkedin,whatsapp,in_person'],
            'source' => ['nullable', 'string', 'max:100'],
            'medium' => ['nullable', 'string', 'max:100'],
            'campaign' => ['nullable', 'string', 'max:255'],
            'referrer_url' => ['nullable', 'string', 'max:2048'],
            'landing_page' => ['nullable', 'string', 'max:2048'],
            'conversion_point' => ['nullable', 'string', 'max:255'],
            'initial_action' => ['nullable', 'string', 'max:255'],
        ];
    }
}
