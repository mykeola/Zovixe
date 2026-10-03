<?php

declare(strict_types=1);

namespace Src\Leads\Controllers;

use Illuminate\Http\JsonResponse;
use Src\Leads\Models\Lead;
use Src\Leads\Requests\QualifyLeadRequest;
use Src\Leads\Requests\StoreLeadRequest;
use Src\Leads\Resources\LeadResource;
use Src\Leads\Services\LeadService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class LeadController
{
    /**
     * Handle initial contact capture (Step 1).
     * Saves immediately to database to prevent drop-off loss.
     */
    public function store(StoreLeadRequest $request, LeadService $leadService): JsonResponse
    {
        try {
            $validated = $request->validated();
            $lead = $leadService->createOrUpdatePartialLead($validated);

            return response()->json([
                'success' => true,
                'message' => 'Contact details recorded. Please complete your system qualification.',
                'data' => new LeadResource($lead),
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to record inquiry. Please verify your details or try again.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Progressively update qualification attributes across steps 2, 3, and 4.
     */
    public function qualify(QualifyLeadRequest $request, Lead $lead, LeadService $leadService): JsonResponse
    {
        try {
            $validated = $request->validated();
            $updatedLead = $leadService->qualifyLead($lead, $validated);

            return response()->json([
                'success' => true,
                'message' => $updatedLead->is_completed
                    ? 'Thank you! Your systems audit request has been fully qualified.'
                    : 'Qualification progress saved.',
                'data' => new LeadResource($updatedLead),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to save qualification step. Please try again.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
