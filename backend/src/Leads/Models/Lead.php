<?php

declare(strict_types=1);

namespace Src\Leads\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

final class Lead extends Model
{
    use HasFactory;

    /**
     * @var string
     */
    protected $table = 'leads';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'company',
        'website',
        'business_model',
        'team_size',
        'revenue_range',
        'service_interest',
        'primary_bottleneck',
        'tech_stack',
        'budget_range',
        'timeline',
        'target_roi',
        'message',
        'outreach_notes',
        'contact_channel',
        'status',
        'qualification_step',
        'is_completed',
        'source',
        'medium',
        'campaign',
        'referrer_url',
        'landing_page',
        'conversion_point',
        'initial_action',
        'last_contacted_at',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'tech_stack' => 'array',
        'qualification_step' => 'integer',
        'is_completed' => 'boolean',
        'last_contacted_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * @return \Illuminate\Database\Eloquent\Relations\HasMany<LeadActivity, $this>
     */
    public function activities(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(LeadActivity::class, 'lead_id')->orderBy('created_at', 'desc');
    }
}
