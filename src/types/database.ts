// Types TypeScript pour la base de données D1

export interface Organization {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  agency_info?: string; // JSON avec les informations détaillées de l'agence
  stripe_customer_id?: string;
  subscription_status: 'inactive' | 'active' | 'cancelled' | 'past_due';
  subscription_plan?: 'basic' | 'pro' | 'enterprise';
  subscription_current_period_end?: number;
  created_at: number;
  updated_at: number;
}

export interface User {
  id: string;
  organization_id?: string;
  email: string;
  password_hash: string;
  role: 'admin' | 'agency' | 'agent';
  first_name?: string;
  last_name?: string;
  phone?: string;
  is_active: number; // SQLite boolean
  last_login?: number;
  created_at: number;
  updated_at: number;
}

export interface ClientCredentials {
  id: string;
  organization_id: string;
  service_type: 'google_sheets' | 'telegram' | 'whatsapp' | 'instagram' | 'wechat' | 'line';
  encrypted_credentials: string;
  is_active: number;
  created_at: number;
  updated_at: number;
}

export interface ChatbotConfig {
  id: string;
  organization_id: string;
  bot_name?: string;
  welcome_message?: string;
  system_prompt?: string;
  conversation_scenarios?: string; // JSON
  wizard_config?: string; // JSON - Configuration du wizard
  openai_model: string;
  temperature: number;
  max_tokens: number;
  is_active: number;
  created_at: number;
  updated_at: number;
}

export interface Conversation {
  id: string;
  organization_id: string;
  channel_type: 'telegram' | 'whatsapp' | 'instagram' | 'wechat' | 'line';
  channel_user_id: string;
  channel_user_name?: string;
  channel_user_phone?: string;
  status: 'active' | 'closed' | 'archived';
  last_message_at?: number;
  created_at: number;
  updated_at: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  organization_id: string;
  direction: 'inbound' | 'outbound';
  content: string;
  ai_response?: string;
  metadata?: string; // JSON
  created_at: number;
}

export interface Lead {
  id: string;
  organization_id: string;
  conversation_id?: string;
  name?: string;
  email?: string;
  phone?: string;
  source_channel: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes?: string;
  metadata?: string; // JSON
  created_at: number;
  updated_at: number;
}

export interface GoogleSheetsIntegration {
  id: string;
  organization_id: string;
  spreadsheet_id: string;
  sheet_name?: string;
  access_token: string;
  refresh_token: string;
  token_expires_at?: number;
  is_active: number;
  created_at: number;
  updated_at: number;
}

export interface StripeEvent {
  id: string;
  organization_id?: string;
  event_type: string;
  event_id: string;
  payload: string; // JSON
  processed: number;
  created_at: number;
}

