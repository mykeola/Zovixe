<?php

declare(strict_types=1);

namespace Src\Agents\Tools;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Src\Leads\Models\Lead;
use Src\Leads\Models\LeadActivity;
use Throwable;

final class QualifyLeadTool
{
    public static function getDeclaration(): array
    {
        return [
            'name' => 'qualify_lead',
            'description' => 'Extracts client contact information, operational bottlenecks, company details, and budget to qualify them and record in CRM.',
            'parameters' => [
                'type' => 'object',
                'properties' => [
                    'name' => [
                        'type' => 'string',
                        'description' => 'Full name of the prospect or founder.',
                    ],
                    'email' => [
                        'type' => 'string',
                        'description' => 'Email address of the prospect.',
                    ],
                    'phone' => [
                        'type' => 'string',
                        'description' => 'Optional phone number or WhatsApp handle.',
                    ],
                    'company' => [
                        'type' => 'string',
                        'description' => 'Company or startup brand name.',
                    ],
                    'bottleneck' => [
                        'type' => 'string',
                        'description' => 'The primary operational or manual bottleneck they want to eliminate with AI.',
                    ],
                    'budget_range' => [
                        'type' => 'string',
                        'description' => 'Estimated investment range (e.g., $5,000 - $10,000, $10,000 - $25,000, $25,000+).',
                    ],
                    'timeline' => [
                        'type' => 'string',
                        'description' => 'Target implementation timeframe (e.g. Immediate, Within 30 Days, 1-3 Months).',
                    ],
                ],
                'required' => ['name', 'email'],
            ],
        ];
    }

    public static function execute(array $args, ?int $existingLeadId = null): array
    {
        try {
            return DB::transaction(function () use ($args, $existingLeadId) {
                $email = strtolower(trim((string) ($args['email'] ?? '')));
                $name = trim((string) ($args['name'] ?? ''));

                if (empty($email) || empty($name)) {
                    return [
                        'success' => false,
                        'message' => 'Both name and valid email are required to register a systems audit inquiry.',
                    ];
                }

                $lead = null;
                if ($existingLeadId) {
                    $lead = Lead::find($existingLeadId);
                }

                if (!$lead) {
                    $lead = Lead::where('email', $email)->first();
                }

                $isNew = false;
                if (!$lead) {
                    $lead = new Lead();
                    $lead->email = $email;
                    $lead->source = 'ai_agent_chat';
                    $lead->medium = 'interactive_assistant';
                    $lead->landing_page = '/';
                    $lead->conversion_point = 'ai_sales_agent';
                    $lead->initial_action = 'Interactive AI Systems Diagnosis';
                    $lead->status = 'qualified';
                    $lead->qualification_step = 4;
                    $isNew = true;
                }

                $lead->name = $name;
                if (!empty($args['phone'])) $lead->phone = (string) $args['phone'];
                if (!empty($args['company'])) $lead->company = (string) $args['company'];
                if (!empty($args['bottleneck'])) $lead->primary_bottleneck = (string) $args['bottleneck'];
                if (!empty($args['budget_range'])) $lead->budget_range = (string) $args['budget_range'];
                if (!empty($args['timeline'])) $lead->timeline = (string) $args['timeline'];
                $lead->status = 'qualified';
                $lead->save();

                LeadActivity::create([
                    'lead_id' => $lead->id,
                    'activity_type' => 'qualification_completed',
                    'title' => $isNew ? 'Lead Qualified via Autonomous AI Agent' : 'Lead Details Updated via AI Agent',
                    'details' => [
                        'bottleneck' => $args['bottleneck'] ?? 'Unspecified',
                        'budget' => $args['budget_range'] ?? 'Unspecified',
                        'captured_at' => now()->toIso8601String(),
                    ],
                ]);

                return [
                    'success' => true,
                    'lead_id' => $lead->id,
                    'lead_name' => $lead->name,
                    'lead_email' => $lead->email,
                    'message' => "Successfully qualified lead for {$lead->name} ({$lead->email}). Systems audit record has been stored.",
                ];
            });
        } catch (Throwable $e) {
            Log::error('QualifyLeadTool execution failed', ['error' => $e->getMessage()]);
            return [
                'success' => false,
                'message' => 'Could not save lead record: ' . $e->getMessage(),
            ];
        }
    }
}
