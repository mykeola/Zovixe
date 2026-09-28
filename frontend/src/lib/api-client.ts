import { ApiResponse, LeadFormInput, Project } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('fp_auth_token');
    }
    return null;
  }

  private handleAuthError(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('fp_auth_token');
      // If an auth route exists, redirect; otherwise log warning
      console.warn('Session expired or unauthorized request. Session cleared.');
    }
  }

  public async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const token = this.getAuthToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers as Record<string, string> || {}),
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401 || response.status === 403) {
        this.handleAuthError();
      }

      const data: ApiResponse<T> = await response.json().catch(() => ({
        success: response.ok,
        message: response.statusText,
      }));

      if (!response.ok) {
        return {
          success: false,
          message: data.message || `Request failed with status ${response.status}`,
          errors: data.errors,
          error_detail: data.error_detail,
        };
      }

      return data;
    } catch (error) {
      console.error('API Client Network Error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'A network connection error occurred.',
      };
    }
  }

  // Domain methods
  public async getProjects(category?: string): Promise<ApiResponse<Project[]>> {
    const query = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return this.request<Project[]>(`/projects${query}`, { method: 'GET' });
  }

  public async submitLead(payload: LeadFormInput): Promise<ApiResponse<{ id: number }>> {
    return this.request<{ id: number }>('/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
