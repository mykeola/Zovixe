import {
  ApiResponse,
  AuthSession,
  BlogPost,
  Lead,
  LeadFormInput,
  LeadQualificationInput,
  Project,
  User,
} from '@/types';

function resolveApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host.includes('oafn.bio') || host.includes('zovixe') || host.includes('localhost') || host.includes('127.0.0.1')) {
      return 'https://studio.oafn.bio/api/v1';
    }
  }
  return 'https://studio.oafn.bio/api/v1';
}

const API_BASE_URL = resolveApiBaseUrl();

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  public getBaseUrl(): string {
    if (typeof window !== 'undefined') {
      const host = window.location.hostname;
      if (host.includes('oafn.bio') || host.includes('zovixe')) {
        return 'https://studio.oafn.bio/api/v1';
      }
    }
    return this.baseUrl || 'https://studio.oafn.bio/api/v1';
  }

  public getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zovixe_auth_token');
    }
    return null;
  }

  public setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('zovixe_auth_token', token);
    }
  }

  public clearAuth(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('zovixe_auth_token');
      localStorage.removeItem('zovixe_user');
    }
  }

  private handleAuthError(): void {
    if (typeof window !== 'undefined') {
      this.clearAuth();
      if (!window.location.pathname.includes('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
  }

  public async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const activeBaseUrl = this.getBaseUrl();
    const url = `${activeBaseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const token = this.getAuthToken();

    const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

    const headers: Record<string, string> = {
      'Accept': 'application/json',
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers as Record<string, string> || {}),
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401 || response.status === 403) {
        if (response.status === 401) {
          this.handleAuthError();
        }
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
      console.warn('API Client Network Notice (using local fallback data):', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'A network connection error occurred.',
      };
    }
  }

  // --- Auth APIs ---
  public async login(credentials: { email: string; password: string }): Promise<ApiResponse<AuthSession>> {
    const res = await this.request<AuthSession>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (res.success && res.data?.token) {
      this.setAuthToken(res.data.token);
      if (typeof window !== 'undefined' && res.data.user) {
        localStorage.setItem('zovixe_user', JSON.stringify(res.data.user));
      }
    }

    return res;
  }

  public async getProfile(): Promise<ApiResponse<User>> {
    return this.request<User>('/auth/me', { method: 'GET' });
  }

  public async logout(): Promise<ApiResponse<null>> {
    const res = await this.request<null>('/auth/logout', { method: 'POST' });
    this.clearAuth();
    return res;
  }

  // --- Admin User Management APIs (Admin Only) ---
  public async getAdminUsers(params: { role?: string; search?: string } = {}): Promise<ApiResponse<User[]>> {
    const query = new URLSearchParams();
    if (params.role) query.append('role', params.role);
    if (params.search) query.append('search', params.search);
    return this.request<User[]>(`/admin/users?${query.toString()}`, { method: 'GET' });
  }

  public async createAdminUser(data: { name: string; email: string; password: string; role: string }): Promise<ApiResponse<User>> {
    return this.request<User>('/admin/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async updateAdminUser(id: number, data: Partial<User & { password?: string }>): Promise<ApiResponse<User>> {
    return this.request<User>(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  public async deleteAdminUser(id: number): Promise<ApiResponse<null>> {
    return this.request<null>(`/admin/users/${id}`, { method: 'DELETE' });
  }

  // --- Blog APIs ---
  public async getPublicBlogPosts(params: { category?: string; search?: string } = {}): Promise<ApiResponse<BlogPost[]>> {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.append('category', params.category);
    if (params.search) query.append('search', params.search);
    return this.request<BlogPost[]>(`/blog/posts?${query.toString()}`, { method: 'GET' });
  }

  public async getPublicBlogPost(slug: string): Promise<ApiResponse<BlogPost>> {
    return this.request<BlogPost>(`/blog/posts/${slug}`, { method: 'GET' });
  }

  public async getAdminBlogPosts(params: { status?: string; search?: string } = {}): Promise<ApiResponse<BlogPost[]>> {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'all') query.append('status', params.status);
    if (params.search) query.append('search', params.search);
    return this.request<BlogPost[]>(`/admin/blog/posts?${query.toString()}`, { method: 'GET' });
  }

  public async createBlogPost(data: Partial<BlogPost>): Promise<ApiResponse<BlogPost>> {
    return this.request<BlogPost>('/admin/blog/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async getAdminBlogPost(id: number): Promise<ApiResponse<BlogPost>> {
    return this.request<BlogPost>(`/admin/blog/posts/${id}`, { method: 'GET' });
  }

  public async updateBlogPost(id: number, data: Partial<BlogPost>): Promise<ApiResponse<BlogPost>> {
    return this.request<BlogPost>(`/admin/blog/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  public async deleteBlogPost(id: number): Promise<ApiResponse<null>> {
    return this.request<null>(`/admin/blog/posts/${id}`, { method: 'DELETE' });
  }

  public async uploadBlogImage(file: File): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('image', file);
    return this.request<{ url: string }>('/admin/blog/upload-image', {
      method: 'POST',
      body: formData,
    });
  }

  public async uploadBlogFreebie(file: File): Promise<ApiResponse<{ file_path: string; file_name: string; download_url: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    return this.request<{ file_path: string; file_name: string; download_url: string }>('/admin/blog/upload-freebie', {
      method: 'POST',
      body: formData,
    });
  }

  public async claimBlogFreebie(
    slug: string,
    payload: {
      name: string;
      email: string;
      source?: string;
      medium?: string;
      campaign?: string;
      referrer_url?: string;
      landing_page?: string;
      conversion_point?: string;
    }
  ): Promise<ApiResponse<{ download_url: string; file_name: string; freebie_title: string; message: string }>> {
    return this.request<{ download_url: string; file_name: string; freebie_title: string; message: string }>(
      `/blog/posts/${slug}/claim-freebie`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  }

  // --- Leads CRM APIs ---
  public async submitLead(payload: LeadFormInput): Promise<ApiResponse<{ id: number; name: string; email: string }>> {
    return this.request<{ id: number; name: string; email: string }>('/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async qualifyLead(id: number, payload: LeadQualificationInput): Promise<ApiResponse<Lead>> {
    return this.request<Lead>(`/leads/${id}/qualify`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  }

  public async getAdminLeads(params: { status?: string; search?: string; source?: string } = {}): Promise<ApiResponse<Lead[]>> {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'all') query.append('status', params.status);
    if (params.search) query.append('search', params.search);
    if (params.source && params.source !== 'all') query.append('source', params.source);
    return this.request<Lead[]>(`/admin/leads?${query.toString()}`, { method: 'GET' });
  }

  public async createAdminLead(data: LeadFormInput): Promise<ApiResponse<Lead>> {
    return this.request<Lead>('/admin/leads', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async updateAdminLead(id: number, data: Partial<Lead>): Promise<ApiResponse<Lead>> {
    return this.request<Lead>(`/admin/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  public async logLeadOutreach(id: number, payload: { channel: string; notes: string; status?: string }): Promise<ApiResponse<Lead>> {
    return this.request<Lead>(`/admin/leads/${id}/outreach`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async deleteAdminLead(id: number): Promise<ApiResponse<null>> {
    return this.request<null>(`/admin/leads/${id}`, { method: 'DELETE' });
  }

  public async deleteLead(id: number): Promise<ApiResponse<null>> {
    return this.deleteAdminLead(id);
  }

  // --- Portfolio ---
  public async getProjects(category?: string): Promise<ApiResponse<Project[]>> {
    const query = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return this.request<Project[]>(`/projects${query}`, { method: 'GET' });
  }

  // --- AI Agent APIs ---
  public async sendAgentMessage(
    sessionId: string,
    message: string,
    mode: 'visitor_sales' | 'admin_copilot' = 'visitor_sales'
  ): Promise<ApiResponse<{
    session_id: string;
    message: string;
    mode: string;
    provider_used: string;
    model_used: string;
    tools_executed: Array<{ tool: string; arguments: any; result: any }>;
    lead_id?: number | null;
  }>> {
    return this.request('/agents/chat', {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionId, message, mode }),
    });
  }

  public async sendAdminCopilotMessage(
    sessionId: string,
    message: string
  ): Promise<ApiResponse<any>> {
    return this.request('/admin/agent/copilot', {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionId, message }),
    });
  }

  public async getAgentProviders(): Promise<ApiResponse<Array<{
    provider: string;
    model: string;
    base_url?: string | null;
    temperature: number;
    is_active: boolean;
    is_fallback: boolean;
    has_key: boolean;
    api_key_masked?: string | null;
  }>>> {
    return this.request('/admin/agent/providers', { method: 'GET' });
  }

  public async updateAgentProvider(
    provider: string,
    data: {
      api_key?: string;
      model: string;
      base_url?: string;
      temperature?: number;
      is_active?: boolean;
      is_fallback?: boolean;
    }
  ): Promise<ApiResponse<any>> {
    return this.request(`/admin/agent/providers/${provider}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async testAgentProvider(provider: string): Promise<ApiResponse<{
    success: boolean;
    provider: string;
    model: string;
    latency_ms: number;
    message: string;
  }>> {
    return this.request(`/admin/agent/providers/${provider}/test`, { method: 'POST' });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

