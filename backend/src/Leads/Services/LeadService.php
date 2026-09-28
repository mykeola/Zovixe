<?php

declare(strict_types=1);

namespace Src\Leads\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Src\Leads\Models\Lead;

final readonly class LeadService
{
    /**
     * Create a new consultation lead within a database transaction.
     *
     * @param array<string, mixed> $payload
     * @return Lead
     */
    public function createLead(array $payload): Lead
    {
        return DB::transaction(function () use ($payload): Lead {
            $lead = Lead::query()->create([
                'name' => trim((string) ($payload['name'] ?? '')),
                'email' => strtolower(trim((string) ($payload['email'] ?? ''))),
                'company' => isset($payload['company']) ? trim((string) $payload['company']) : null,
                'service_interest' => isset($payload['service_interest']) ? trim((string) $payload['service_interest']) : null,
                'message' => isset($payload['message']) ? trim((string) $payload['message']) : null,
                'status' => 'new',
            ]);

            Log::info('New consultation lead successfully submitted.', [
                'lead_id' => $lead->id,
                'email' => $lead->email,
            ]);

            return $lead;
        });
    }
}
