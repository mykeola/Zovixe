<?php

declare(strict_types=1);

namespace Src\Agents\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Src\Auth\Models\User;
use Src\Leads\Models\Lead;

final class AgentConversation extends Model
{
    /**
     * @var string
     */
    protected $table = 'agent_conversations';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'session_id',
        'user_id',
        'mode',
        'lead_id',
        'metadata',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'metadata' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function lead(): BelongsTo
    {
        return $this->belongsTo(Lead::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(AgentMessage::class, 'conversation_id')->orderBy('created_at', 'asc');
    }
}
