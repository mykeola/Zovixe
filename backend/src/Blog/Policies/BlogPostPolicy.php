<?php

declare(strict_types=1);

namespace Src\Blog\Policies;

use Src\Auth\Models\User;
use Src\Blog\Models\BlogPost;

final class BlogPostPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isContentWriter();
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(?User $user, BlogPost $post): bool
    {
        // Public can view if published
        if ($post->status?->value === 'published') {
            return true;
        }

        // Drafts/archived require admin or content writer
        return $user !== null && ($user->isAdmin() || $user->isContentWriter());
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->isAdmin() || $user->isContentWriter();
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, BlogPost $post): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        if ($user->isContentWriter()) {
            return $user->id === $post->author_id || true; // content writers collaborate
        }

        return false;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, BlogPost $post): bool
    {
        return $user->isAdmin() || $user->isContentWriter();
    }
}
