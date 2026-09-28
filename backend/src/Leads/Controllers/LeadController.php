<?php

declare(strict_types=1);

namespace Src\Leads\Controllers;

use Illuminate\Http\JsonResponse;
use Src\Leads\Requests\StoreLeadRequest;
use Src\Leads\Resources\LeadResource;
use Src\Leads\Services\LeadService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class LeadController
{
    /**
     * Handle incoming consultation / book a call requests.
     */
    public function store(StoreLeadRequest $request, LeadService $leadService): JsonResponse
    {
        try {
            $validated = $request->validated();
            $lead = $leadService->createLead($validated);

            return response()->json([
                'success' => true,
                'message' => 'Thank you! Your call request has been received. Our team will contact you shortly.',
                'data' => new LeadResource($lead),
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to submit booking inquiry. Please verify your details or try again later.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
