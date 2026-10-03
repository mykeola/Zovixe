<?php

declare(strict_types=1);

namespace Src\Blog\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Src\Auth\Models\User;
use Src\Blog\Enums\PostStatus;

final class BlogPost extends Model
{
    use HasFactory;

    /**
     * @var string
     */
    protected $table = 'blog_posts';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'featured_image',
        'category',
        'status',
        'author_id',
        'published_at',
        'meta_title',
        'meta_description',
        'has_freebie',
        'freebie_title',
        'freebie_description',
        'freebie_file_path',
        'freebie_file_name',
        'freebie_button_cta',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => PostStatus::class,
            'published_at' => 'datetime',
            'has_freebie' => 'boolean',
        ];
    }

    /**
     * Author relationship.
     *
     * @return BelongsTo<User, BlogPost>
     */
    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    /**
     * Scope a query to only include published blog posts.
     *
     * @param Builder<BlogPost> $query
     */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', PostStatus::PUBLISHED->value)
              ->whereNotNull('published_at')
              ->where('published_at', '<=', now());
    }
}
