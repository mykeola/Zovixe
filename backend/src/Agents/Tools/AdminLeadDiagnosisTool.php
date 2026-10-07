<?php

declare(strict_types=1);

namespace Src\Agents\Tools;

use Src\Leads\Models\Lead;

final class AdminLeadDiagnosisTool
{
    public static function getDeclaration(): array
    {
        return [
            'name' => 'diagnose_lead_for_admin',
            'description' => 'Generates an executive lead diagnosis, buying intent score, and tailored outreach talking points for the Zovixe consulting team.',
            'parameters' => [
                'type' => 'object',
                'properties' => [
                    'lead_id' => [
                        'type' => 'integer',
                        'description' => 'The internal ID of the lead to analyze.',
                    ],
                ],
                'required' => ['lead_id'],
            ],
        ];
    }

    public static function execute(array $args): array
    {
        $leadId = (int) ($args['lead_id'] ?? 0);
        $lead = Lead::with('activities')->find($leadId);

        if (!$lead) {
            return [
                'success' => false,
                'message' => "Lead with ID #{$leadId} not found.",
            ];
        }

        // Calculate intent score based on attributes
        $score = 50;
        if (!empty($lead->budget_range) && str_contains($lead->budget_range, '25,000')) $score += 25;
        if (!empty($lead->phone)) $score += 10;
        if (!empty($lead->primary_bottleneck)) $score += 15;
        $score = min($score, 99);

        $talkingPoints = [
            "Acknowledge their stated friction point: '{$lead->primary_bottleneck}'",
            "Present 1 relevant production agent case study matching their business model ({$lead->business_model})",
            "Offer to deliver the custom systems architecture blueprint during the discovery session",
        ];

        return [
            'success' => true,
            'lead_id' => $lead->id,
            'lead_name' => $lead->name,
            'company' => $lead->company ?? 'Independent / Startup',
            'estimated_intent_score' => "{$score}/100",
            'urgency' => $lead->timeline ?? 'Standard',
            'suggested_outreach_channel' => !empty($lead->phone) ? 'WhatsApp / Direct Call' : 'Personalized Email',
            'recommended_talking_points' => $talkingPoints,
        ];
    }
}
