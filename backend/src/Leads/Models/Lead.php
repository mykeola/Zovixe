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
        'company',
        'service_interest',
        'message',
        'status',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
