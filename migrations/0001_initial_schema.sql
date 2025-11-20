-- Table des organisations (clients/agences)
CREATE TABLE IF NOT EXISTS organizations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  address TEXT,
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'inactive', -- inactive, active, cancelled, past_due
  subscription_plan TEXT, -- basic, pro, enterprise
  subscription_current_period_end INTEGER,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);

-- Table des utilisateurs (admin, agence, agent)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'agent', -- admin, agency, agent
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  is_active INTEGER DEFAULT 1,
  last_login INTEGER,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- Table des credentials sécurisés par client
CREATE TABLE IF NOT EXISTS client_credentials (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL,
  service_type TEXT NOT NULL, -- google_sheets, telegram, whatsapp, instagram, wechat, line
  encrypted_credentials TEXT NOT NULL, -- JSON chiffré
  is_active INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  UNIQUE(organization_id, service_type)
);

-- Table des configurations chatbot par organisation
CREATE TABLE IF NOT EXISTS chatbot_configs (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL UNIQUE,
  bot_name TEXT,
  welcome_message TEXT,
  system_prompt TEXT,
  conversation_scenarios TEXT, -- JSON des scénarios
  openai_model TEXT DEFAULT 'gpt-4',
  temperature REAL DEFAULT 0.7,
  max_tokens INTEGER DEFAULT 500,
  is_active INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- Table des conversations
CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL,
  channel_type TEXT NOT NULL, -- telegram, whatsapp, instagram, wechat, line
  channel_user_id TEXT NOT NULL, -- ID utilisateur sur le canal
  channel_user_name TEXT,
  channel_user_phone TEXT,
  status TEXT DEFAULT 'active', -- active, closed, archived
  last_message_at INTEGER,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- Table des messages
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  organization_id TEXT NOT NULL,
  direction TEXT NOT NULL, -- inbound, outbound
  content TEXT NOT NULL,
  ai_response TEXT,
  metadata TEXT, -- JSON pour données additionnelles
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- Table des leads
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL,
  conversation_id TEXT,
  name TEXT,
  email TEXT,
  phone TEXT,
  source_channel TEXT, -- telegram, whatsapp, etc.
  status TEXT DEFAULT 'new', -- new, contacted, qualified, converted, lost
  notes TEXT,
  metadata TEXT, -- JSON pour données extraites (budget, localisation, etc.)
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE SET NULL
);

-- Table des intégrations Google Sheets
CREATE TABLE IF NOT EXISTS google_sheets_integrations (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL,
  spreadsheet_id TEXT NOT NULL,
  sheet_name TEXT,
  access_token TEXT NOT NULL,
  refresh_token TEXT NOT NULL,
  token_expires_at INTEGER,
  is_active INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- Table des événements Stripe
CREATE TABLE IF NOT EXISTS stripe_events (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  event_type TEXT NOT NULL,
  event_id TEXT UNIQUE NOT NULL,
  payload TEXT NOT NULL, -- JSON de l'événement
  processed INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_users_organization ON users(organization_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_conversations_org ON conversations(organization_id);
CREATE INDEX IF NOT EXISTS idx_conversations_channel ON conversations(channel_type, channel_user_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_org ON messages(organization_id);
CREATE INDEX IF NOT EXISTS idx_leads_org ON leads(organization_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_client_credentials_org ON client_credentials(organization_id);

