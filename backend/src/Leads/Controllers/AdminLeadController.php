<?php

declare(strict_types=1);

namespace Src\Leads\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Src\Auth\Models\User;
use Src\Leads\Models\Lead;
use Src\Leads\Requests\AdminCreateLeadRequest;
use Src\Leads\Requests\AdminUpdateLeadRequest;
use Src\Leads\Requests\LogOutreachRequest;
use Src\Leads\Resources\LeadResource;
use Src\Leads\Services\LeadService;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

final readonly class AdminLeadController
{
    /**
     * List all leads with filtering and pagination.
     */
    public function index(Request $request, LeadService $leadService): JsonResponse
    {
        try {
            $leads = $leadService->listLeads($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Leads retrieved successfully.',
                'data' => LeadResource::collection($leads->items()),
                'meta' => [
                    'current_page' => $leads->currentPage(),
                    'last_page' => $leads->lastPage(),
                    'per_page' => $leads->perPage(),
                    'total' => $leads->total(),
                ],
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load leads list.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Create a new lead record manually.
     */
    public function store(AdminCreateLeadRequest $request, LeadService $leadService): JsonResponse
    {
        try {
            $lead = $leadService->createLead($request->validated());

            return response()->json([
                'success' => true,
                'message' => "Lead for '{$lead->name}' recorded successfully.",
                'data' => new LeadResource($lead),
            ], Response::HTTP_CREATED);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to record new lead.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * View lead details.
     */
    public function show(Lead $lead): JsonResponse
    {
        $lead->load('activities');

        return response()->json([
            'success' => true,
            'message' => 'Lead details retrieved.',
            'data' => new LeadResource($lead),
        ], Response::HTTP_OK);
    }

    /**
     * Update lead information or status.
     */
    public function update(AdminUpdateLeadRequest $request, Lead $lead, LeadService $leadService): JsonResponse
    {
        try {
            $updatedLead = $leadService->updateLead($lead, $request->validated());

            return response()->json([
                'success' => true,
                'message' => "Lead '{$updatedLead->name}' updated successfully.",
                'data' => new LeadResource($updatedLead),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update lead.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Log outreach action and update status.
     */
    public function logOutreach(LogOutreachRequest $request, Lead $lead, LeadService $leadService): JsonResponse
    {
        try {
            /** @var User $actor */
            $actor = $request->user();
            $updatedLead = $leadService->logOutreach($lead, $request->validated(), $actor);

            return response()->json([
                'success' => true,
                'message' => 'Outreach interaction logged successfully.',
                'data' => new LeadResource($updatedLead),
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to log outreach.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Delete a lead record.
     */
    public function destroy(Lead $lead, LeadService $leadService): JsonResponse
    {
        try {
            $name = $lead->name;
            $leadService->deleteLead($lead);

            return response()->json([
                'success' => true,
                'message' => "Lead '{$name}' has been permanently deleted.",
            ], Response::HTTP_OK);
        } catch (Throwable $exception) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete lead.',
                'error_detail' => config('app.debug') ? $exception->getMessage() : null,
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
