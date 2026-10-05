export const ZOVIXE_SERVICES = [
  'AI Implementation Partner',
  'AI Consulting Partner',
  'Enterprise AI Implementation',
  'Forward Deployed Engineering',
  'Startup Accelerator',
] as const;

export type ZovixeService = (typeof ZOVIXE_SERVICES)[number];

export type ProjectCategory =
  | 'ai_implementation'
  | 'ai_consulting'
  | 'enterprise_ai'
  | 'forward_deployed'
  | 'startup_accelerator'
  | string;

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

export type UserRole = 'admin' | 'content_writer' | 'personal_assistant';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  role_label: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AuthSession {
  token: string;
  token_type: string;
  user: User;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  category: string;
  status: 'draft' | 'published' | 'archived';
  status_label: string;
  reading_time: string;
  author: {
    id: number;
    name: string;
    email: string | null;
  };
  meta: {
    title: string;
    description: string | null;
  };
  published_at: string | null;
  has_freebie?: boolean;
  freebie_title?: string | null;
  freebie_description?: string | null;
  freebie_file_path?: string | null;
  freebie_file_name?: string | null;
  freebie_button_cta?: string | null;
  freebie_download_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeadActivity {
  id: number;
  lead_id: number;
  activity_type: string;
  title: string;
  description?: string | null;
  page_url?: string | null;
  referrer_url?: string | null;
  source?: string | null;
  metadata?: Record<string, unknown> | null;
  created_at: string;
}

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  website?: string | null;
  business_model?: string | null;
  team_size?: string | null;
  revenue_range?: string | null;
  service_interest: string | null;
  primary_bottleneck?: string | null;
  tech_stack?: string[] | null;
  budget_range?: string | null;
  timeline?: string | null;
  target_roi?: string | null;
  qualification_step?: number;
  is_completed?: boolean;
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  referrer_url?: string | null;
  landing_page?: string | null;
  conversion_point?: string | null;
  initial_action?: string | null;
  activities?: LeadActivity[];
  message: string | null;
  outreach_notes: string | null;
  contact_channel: 'email' | 'phone' | 'linkedin' | 'whatsapp' | 'in_person' | null;
  last_contacted_at: string | null;
  status: 'new' | 'partial' | 'contacted' | 'in_progress' | 'qualified' | 'proposal_sent' | 'closed_won' | 'closed_lost' | string;
  created_at: string;
  updated_at: string;
}

export interface LeadFormInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  business_model?: string;
  team_size?: string;
  revenue_range?: string;
  service_interest?: string;
  primary_bottleneck?: string;
  tech_stack?: string[];
  budget_range?: string;
  timeline?: string;
  target_roi?: string;
  message?: string;
  outreach_notes?: string;
  contact_channel?: string;
  status?: string;
  source?: string;
  medium?: string;
  campaign?: string;
  referrer_url?: string;
  landing_page?: string;
  conversion_point?: string;
  initial_action?: string;
}

export interface LeadQualificationInput {
  company?: string;
  website?: string;
  business_model?: string;
  team_size?: string;
  revenue_range?: string;
  primary_bottleneck?: string;
  tech_stack?: string[];
  budget_range?: string;
  timeline?: string;
  target_roi?: string;
  message?: string;
  qualification_step?: number;
  is_completed?: boolean;
  source?: string;
  referrer_url?: string;
  landing_page?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  errors?: Record<string, string[]>;
  error_detail?: string | null;
}
