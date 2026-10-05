<?php

declare(strict_types=1);

namespace Src\Leads\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class LeadActivity extends Model
{
    use HasFactory;

    /**
     * @var string
     */
    protected $table = 'lead_activities';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'lead_id',
        'activity_type',
        'title',
        'description',
        'page_url',
        'referrer_url',
        'source',
        'metadata',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'metadata' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * @return BelongsTo<Lead, $this>
     */
    public function lead(): BelongsTo
    {
        return $this->belongsTo(Lead::class, 'lead_id');
    }
}
