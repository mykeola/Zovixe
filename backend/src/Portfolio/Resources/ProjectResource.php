<?php

declare(strict_types=1);

namespace Src\Portfolio\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \Src\Portfolio\Models\Project
 */
final class ProjectResource extends JsonResource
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
            'title' => $this->title,
            'slug' => $this->slug,
            'category' => $this->category,
            'category_label' => $this->category_label,
            'headline' => $this->headline,
            'description' => $this->description,
            'image_url' => $this->image_url,
            'quote' => $this->quote,
            'client_name' => $this->client_name,
            'order' => $this->order,
            'is_featured' => $this->is_featured,
        ];
    }
}
