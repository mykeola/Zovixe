<?php

declare(strict_types=1);

namespace Src\Agents\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class AgentMessage extends Model
{
    /**
     * @var string
     */
    protected $table = 'agent_messages';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'conversation_id',
        'role',
        'content',
        'tool_calls',
        'tool_results',
        'provider_used',
        'model_used',
        'tokens_used',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'tool_calls' => 'array',
        'tool_results' => 'array',
        'tokens_used' => 'integer',
    ];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(AgentConversation::class, 'conversation_id');
    }
}
