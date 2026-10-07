<?php

declare(strict_types=1);

namespace Src\Agents\Models;

use Illuminate\Database\Eloquent\Model;

final class AgentProviderSetting extends Model
{
    /**
     * @var string
     */
    protected $table = 'agent_provider_settings';

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'provider',
        'api_key',
        'model',
        'base_url',
        'temperature',
        'is_active',
        'is_fallback',
        'system_prompt',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'temperature' => 'float',
        'is_active' => 'boolean',
        'is_fallback' => 'boolean',
    ];
}
