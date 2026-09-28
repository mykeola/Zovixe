<?php

declare(strict_types=1);

namespace Src\Portfolio\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

final class Project extends Model
{
    use HasFactory;

    /**
     * @var string
     */
    protected $table = 'projects';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'slug',
        'category',
        'category_label',
        'headline',
        'description',
        'image_url',
        'quote',
        'client_name',
        'order',
        'is_featured',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'is_featured' => 'boolean',
        'order' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
