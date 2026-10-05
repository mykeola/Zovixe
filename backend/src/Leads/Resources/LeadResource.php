<?php

declare(strict_types=1);

namespace Src\Leads\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Src\Leads\Models\Lead;

/**
 * @mixin Lead
 */
final class LeadResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'company' => $this->company,
            'website' => $this->website,
            'business_model' => $this->business_model,
            'team_size' => $this->team_size,
            'revenue_range' => $this->revenue_range,
            'service_interest' => $this->service_interest,
            'primary_bottleneck' => $this->primary_bottleneck,
            'tech_stack' => $this->tech_stack ?? [],
            'budget_range' => $this->budget_range,
            'timeline' => $this->timeline,
            'target_roi' => $this->target_roi,
            'message' => $this->message,
            'outreach_notes' => $this->outreach_notes,
            'contact_channel' => $this->contact_channel,
            'status' => $this->status,
            'qualification_step' => (int) ($this->qualification_step ?? 1),
            'is_completed' => (bool) $this->is_completed,
            'source' => $this->source,
            'medium' => $this->medium,
            'campaign' => $this->campaign,
            'referrer_url' => $this->referrer_url,
            'landing_page' => $this->landing_page,
            'conversion_point' => $this->conversion_point,
            'initial_action' => $this->initial_action,
            'activities' => LeadActivityResource::collection($this->whenLoaded('activities')),
            'last_contacted_at' => $this->last_contacted_at?->toISOString(),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
