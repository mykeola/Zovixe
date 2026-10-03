<?php

declare(strict_types=1);

namespace Src\Leads\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Src\Auth\Models\User;
use Src\Leads\Events\LeadCreated;
use Src\Leads\Events\LeadOutreachLogged;
use Src\Leads\Events\LeadUpdated;
use Src\Leads\Models\Lead;

final readonly class LeadService
{
    /**
     * List leads with filtering, search, and pagination.
     *
     * @param array<string, mixed> $filters
     */
    public function listLeads(array $filters = []): LengthAwarePaginator
    {
        $query = Lead::query()->orderBy('created_at', 'desc');

        if (!empty($filters['status']) && $filters['status'] !== 'all') {
            $query->where('status', $filters['status']);
        }

        if (isset($filters['is_completed'])) {
            $query->where('is_completed', filter_var($filters['is_completed'], FILTER_VALIDATE_BOOLEAN));
        }

        if (!empty($filters['search'])) {
            $search = '%' . trim((string) $filters['search']) . '%';
            $query->where(function ($q) use ($search): void {
                $q->where('name', 'like', $search)
                  ->orWhere('email', 'like', $search)
                  ->orWhere('company', 'like', $search)
                  ->orWhere('service_interest', 'like', $search)
                  ->orWhere('primary_bottleneck', 'like', $search);
            });
        }

        $perPage = isset($filters['per_page']) ? (int) $filters['per_page'] : 15;

        return $query->paginate($perPage);
    }

    /**
     * Immediately capture Step 1 contact information (prevents drop-off loss).
     *
     * @param array<string, mixed> $payload
     * @return Lead
     */
    public function createOrUpdatePartialLead(array $payload): Lead
    {
        return DB::transaction(function () use ($payload): Lead {
            $email = strtolower(trim((string) ($payload['email'] ?? '')));
            $name = trim((string) ($payload['name'] ?? ''));
            $phone = isset($payload['phone']) ? trim((string) $payload['phone']) : null;
            $company = isset($payload['company']) ? trim((string) $payload['company']) : null;
            $serviceInterest = isset($payload['service_interest']) ? trim((string) $payload['service_interest']) : 'Systems Architecture';
            $message = isset($payload['message']) ? trim((string) $payload['message']) : null;

            /** @var Lead|null $existingLead */
            $existingLead = Lead::query()->where('email', $email)->first();

            if ($existingLead !== null) {
                $existingLead->update([
                    'name' => $name ?: $existingLead->name,
                    'phone' => $phone ?: $existingLead->phone,
                    'company' => $company ?: $existingLead->company,
                    'service_interest' => $serviceInterest ?: $existingLead->service_interest,
                    'message' => $message ?: $existingLead->message,
                ]);

                event(new LeadUpdated($existingLead));

                return $existingLead->fresh();
            }

            $lead = Lead::query()->create([
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'company' => $company,
                'service_interest' => $serviceInterest,
                'message' => $message,
                'status' => 'partial',
                'qualification_step' => 1,
                'is_completed' => false,
            ]);

            // Dispatch EDA Domain Event so team or automation is aware of the new lead
            event(new LeadCreated($lead));

            Log::info('Step 1 contact captured into database.', [
                'lead_id' => $lead->id,
                'email' => $lead->email,
            ]);

            return $lead;
        });
    }

    /**
     * Progressively update qualification attributes as user advances steps.
     *
     * @param Lead $lead
     * @param array<string, mixed> $payload
     * @return Lead
     */
    public function qualifyLead(Lead $lead, array $payload): Lead
    {
        return DB::transaction(function () use ($lead, $payload): Lead {
            $data = [];

            if (isset($payload['company'])) $data['company'] = trim((string) $payload['company']);
            if (isset($payload['website'])) $data['website'] = trim((string) $payload['website']);
            if (isset($payload['business_model'])) $data['business_model'] = trim((string) $payload['business_model']);
            if (isset($payload['team_size'])) $data['team_size'] = trim((string) $payload['team_size']);
            if (isset($payload['revenue_range'])) $data['revenue_range'] = trim((string) $payload['revenue_range']);
            if (isset($payload['primary_bottleneck'])) $data['primary_bottleneck'] = trim((string) $payload['primary_bottleneck']);
            if (isset($payload['tech_stack'])) $data['tech_stack'] = (array) $payload['tech_stack'];
            if (isset($payload['budget_range'])) $data['budget_range'] = trim((string) $payload['budget_range']);
            if (isset($payload['timeline'])) $data['timeline'] = trim((string) $payload['timeline']);
            if (isset($payload['target_roi'])) $data['target_roi'] = trim((string) $payload['target_roi']);
            if (isset($payload['message'])) $data['message'] = trim((string) $payload['message']);

            if (isset($payload['qualification_step'])) {
                $data['qualification_step'] = max((int) $lead->qualification_step, (int) $payload['qualification_step']);
            }

            if (!empty($payload['is_completed'])) {
                $data['is_completed'] = true;
                $data['status'] = 'qualified';
                $data['qualification_step'] = 4;
            }

            $lead->update($data);

            // Dispatch EDA event
            event(new LeadUpdated($lead));

            Log::info('Lead qualification step updated.', [
                'lead_id' => $lead->id,
                'step' => $lead->qualification_step,
                'is_completed' => $lead->is_completed,
            ]);

            return $lead->fresh();
        });
    }

    /**
     * Create a new consultation lead manually (Admin CRM).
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
                'phone' => isset($payload['phone']) ? trim((string) $payload['phone']) : null,
                'company' => isset($payload['company']) ? trim((string) $payload['company']) : null,
                'website' => isset($payload['website']) ? trim((string) $payload['website']) : null,
                'business_model' => isset($payload['business_model']) ? trim((string) $payload['business_model']) : null,
                'team_size' => isset($payload['team_size']) ? trim((string) $payload['team_size']) : null,
                'revenue_range' => isset($payload['revenue_range']) ? trim((string) $payload['revenue_range']) : null,
                'service_interest' => isset($payload['service_interest']) ? trim((string) $payload['service_interest']) : 'Systems Architecture',
                'primary_bottleneck' => isset($payload['primary_bottleneck']) ? trim((string) $payload['primary_bottleneck']) : null,
                'tech_stack' => isset($payload['tech_stack']) ? (array) $payload['tech_stack'] : null,
                'budget_range' => isset($payload['budget_range']) ? trim((string) $payload['budget_range']) : null,
                'timeline' => isset($payload['timeline']) ? trim((string) $payload['timeline']) : null,
                'target_roi' => isset($payload['target_roi']) ? trim((string) $payload['target_roi']) : null,
                'message' => isset($payload['message']) ? trim((string) $payload['message']) : null,
                'status' => (string) ($payload['status'] ?? 'new'),
                'qualification_step' => 4,
                'is_completed' => true,
            ]);

            event(new LeadCreated($lead));

            return $lead;
        });
    }

    /**
     * Update an existing lead record (Admin CRM).
     *
     * @param Lead $lead
     * @param array<string, mixed> $payload
     * @return Lead
     */
    public function updateLead(Lead $lead, array $payload): Lead
    {
        return DB::transaction(function () use ($lead, $payload): Lead {
            $data = [];

            if (isset($payload['name'])) $data['name'] = trim((string) $payload['name']);
            if (isset($payload['email'])) $data['email'] = strtolower(trim((string) $payload['email']));
            if (array_key_exists('phone', $payload)) $data['phone'] = $payload['phone'];
            if (array_key_exists('company', $payload)) $data['company'] = $payload['company'];
            if (array_key_exists('website', $payload)) $data['website'] = $payload['website'];
            if (array_key_exists('business_model', $payload)) $data['business_model'] = $payload['business_model'];
            if (array_key_exists('team_size', $payload)) $data['team_size'] = $payload['team_size'];
            if (array_key_exists('revenue_range', $payload)) $data['revenue_range'] = $payload['revenue_range'];
            if (array_key_exists('service_interest', $payload)) $data['service_interest'] = $payload['service_interest'];
            if (array_key_exists('primary_bottleneck', $payload)) $data['primary_bottleneck'] = $payload['primary_bottleneck'];
            if (array_key_exists('tech_stack', $payload)) $data['tech_stack'] = (array) $payload['tech_stack'];
            if (array_key_exists('budget_range', $payload)) $data['budget_range'] = $payload['budget_range'];
            if (array_key_exists('timeline', $payload)) $data['timeline'] = $payload['timeline'];
            if (array_key_exists('target_roi', $payload)) $data['target_roi'] = $payload['target_roi'];
            if (array_key_exists('message', $payload)) $data['message'] = $payload['message'];
            if (isset($payload['status'])) $data['status'] = (string) $payload['status'];
            if (array_key_exists('outreach_notes', $payload)) $data['outreach_notes'] = $payload['outreach_notes'];
            if (array_key_exists('contact_channel', $payload)) $data['contact_channel'] = $payload['contact_channel'];

            $lead->update($data);

            event(new LeadUpdated($lead));

            return $lead->fresh();
        });
    }

    /**
     * Log an outreach interaction by a Personal Assistant or Admin.
     *
     * @param Lead $lead
     * @param array<string, mixed> $payload
     * @param User $actor
     * @return Lead
     */
    public function logOutreach(Lead $lead, array $payload, User $actor): Lead
    {
        return DB::transaction(function () use ($lead, $payload, $actor): Lead {
            $channel = (string) $payload['channel'];
            $newNotes = trim((string) $payload['notes']);
            $timestamp = now()->format('Y-m-d H:i');

            $existingNotes = $lead->outreach_notes ? "{$lead->outreach_notes}\n\n" : '';
            $appendedNotes = "{$existingNotes}[{$timestamp}] [{$actor->name} via " . strtoupper($channel) . "]: {$newNotes}";

            $lead->update([
                'outreach_notes' => $appendedNotes,
                'contact_channel' => $channel,
                'last_contacted_at' => now(),
                'status' => $payload['status'] ?? ($lead->status === 'new' || $lead->status === 'partial' ? 'contacted' : $lead->status),
            ]);

            event(new LeadOutreachLogged($lead, $actor, $channel, $newNotes));

            return $lead->fresh();
        });
    }

    /**
     * Delete a lead.
     */
    public function deleteLead(Lead $lead): void
    {
        DB::transaction(function () use ($lead): void {
            $lead->delete();
        });
    }
}
