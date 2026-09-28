<?php

declare(strict_types=1);

namespace Src\Portfolio\Services;

use Illuminate\Database\Eloquent\Collection;
use Src\Portfolio\Models\Project;

final readonly class PortfolioService
{
    /**
     * Retrieve projects, optionally filtered by category.
     *
     * @param string|null $category
     * @return Collection<int, Project>
     */
    public function getProjects(?string $category = null): Collection
    {
        $query = Project::query()->orderBy('order', 'asc');

        if ($category !== null && $category !== '' && $category !== 'all') {
            $query->where('category', $category);
        }

        return $query->get();
    }

    /**
     * Retrieve a single project by its slug.
     */
    public function getProjectBySlug(string $slug): ?Project
    {
        return Project::query()->where('slug', $slug)->first();
    }
}
