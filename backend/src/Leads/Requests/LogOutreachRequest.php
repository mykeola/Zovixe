<?php

declare(strict_types=1);

namespace Src\Leads\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class LogOutreachRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        return $user !== null && ($user->isAdmin() || $user->isPersonalAssistant());
    }

    public function rules(): array
    {
        return [
            'channel' => ['required', 'string', 'in:email,phone,linkedin,whatsapp,in_person'],
            'notes' => ['required', 'string', 'max:5000'],
            'status' => ['nullable', 'string', 'in:contacted,in_progress,qualified,proposal_sent,closed_won,closed_lost'],
        ];
    }

    public function messages(): array
    {
        return [
            'channel.required' => 'Please select the outreach channel (e.g. email, phone, linkedin, whatsapp).',
            'notes.required' => 'Outreach notes / interaction summary is required.',
        ];
    }
}
