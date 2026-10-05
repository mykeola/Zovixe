<?php

declare(strict_types=1);

namespace Src\Leads\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Src\Leads\Models\LeadActivity;

/**
 * @mixin LeadActivity
 */
final class LeadActivityResource extends JsonResource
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
            'lead_id' => $this->lead_id,
            'activity_type' => $this->activity_type,
            'title' => $this->title,
            'description' => $this->description,
            'page_url' => $this->page_url,
            'referrer_url' => $this->referrer_url,
            'source' => $this->source,
            'metadata' => $this->metadata,
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}
