export type ProjectCategory = 'marketing' | 'web_design' | 'branding' | 'social_media';

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: ProjectCategory | string;
  category_label: string;
  headline: string | null;
  description: string;
  image_url: string | null;
  quote: string | null;
  client_name: string | null;
  order: number;
  is_featured: boolean;
}

export interface LeadFormInput {
  name: string;
  email: string;
  company?: string;
  service_interest?: string;
  message?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
  error_detail?: string | null;
}
