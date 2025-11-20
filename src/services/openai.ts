// Service OpenAI pour le traitement des conversations

import OpenAI from 'openai';
import type { ChatbotConfig, Conversation, Message } from '../types/database';

export interface ConversationContext {
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>;
  config: ChatbotConfig;
  organizationId: string;
}

/**
 * Génère une réponse IA basée sur la conversation et la configuration
 */
export async function generateAIResponse(
  userMessage: string,
  context: ConversationContext,
  openaiApiKey: string
): Promise<string> {
  try {
    // Crée une instance OpenAI avec la clé API
    const openai = new OpenAI({
      apiKey: openaiApiKey || '',
    });

    // Construit le système prompt avec la configuration
    const systemPrompt = buildSystemPrompt(context.config);
    
    // Prépare les messages pour OpenAI
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: systemPrompt,
      },
      ...context.messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
      {
        role: 'user',
        content: userMessage,
      },
    ];
    
    // Appel à l'API OpenAI
    const completion = await openai.chat.completions.create({
      model: context.config.openai_model || 'gpt-4',
      messages: messages,
      temperature: context.config.temperature || 0.7,
      max_tokens: context.config.max_tokens || 500,
    });
    
    const response = completion.choices[0]?.message?.content || 'Désolé, je n\'ai pas pu générer de réponse.';
    
    return response;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Erreur lors de la génération de la réponse IA');
  }
}

/**
 * Construit le prompt système basé sur la configuration
 */
function buildSystemPrompt(config: ChatbotConfig): string {
  // Si un prompt système a été généré automatiquement, l'utiliser directement
  if (config.system_prompt) {
    return config.system_prompt;
  }
  
  // Sinon, utiliser un prompt par défaut
  let prompt = `Tu es un assistant IA spécialisé dans l'immobilier pour une agence immobilière.
Tu dois être professionnel, courtois et aider les clients à trouver des biens immobiliers adaptés à leurs besoins.
`;
  
  if (config.conversation_scenarios) {
    try {
      const scenarios = JSON.parse(config.conversation_scenarios);
      prompt += `\nScénarios de conversation à suivre:\n${JSON.stringify(scenarios, null, 2)}\n`;
    } catch (e) {
      // Ignore si le JSON est invalide
    }
  }
  
  prompt += `\nImportant: 
- Pose des questions pertinentes pour comprendre les besoins (budget, localisation, type de bien, etc.)
- Sois concis mais informatif
- Propose toujours de mettre en relation avec un agent si nécessaire
- Ne donne jamais de prix exacts sans vérifier les listings disponibles`;
  
  return prompt;
}

/**
 * Extrait les informations de lead depuis la conversation
 */
export function extractLeadInfo(messages: Array<{ role: string; content: string }>): {
  name?: string;
  email?: string;
  phone?: string;
  budget?: string;
  location?: string;
  propertyType?: string;
  metadata?: Record<string, any>;
} {
  const leadInfo: any = {};
  const metadata: Record<string, any> = {};
  
  // Analyse les messages pour extraire les informations
  const allText = messages.map(m => m.content).join(' ');
  
  // Extraction d'email (pattern simple)
  const emailMatch = allText.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
  if (emailMatch) {
    leadInfo.email = emailMatch[0];
  }
  
  // Extraction de téléphone (pattern français)
  const phoneMatch = allText.match(/(?:\+33|0)[1-9](?:[.\s-]?\d{2}){4}/);
  if (phoneMatch) {
    leadInfo.phone = phoneMatch[0].replace(/[.\s-]/g, '');
  }
  
  // Extraction de budget
  const budgetMatch = allText.match(/(?:budget|prix|maximum|jusqu'?à)\s*(?:de\s*)?(\d+(?:\s*\d{3})*)\s*(?:€|euros?)/i);
  if (budgetMatch) {
    metadata.budget = budgetMatch[1].replace(/\s/g, '');
  }
  
  // Extraction de localisation
  const locationKeywords = ['paris', 'lyon', 'marseille', 'toulouse', 'nice', 'nantes', 'strasbourg'];
  for (const keyword of locationKeywords) {
    if (allText.toLowerCase().includes(keyword)) {
      metadata.location = keyword;
      break;
    }
  }
  
  if (Object.keys(metadata).length > 0) {
    leadInfo.metadata = metadata;
  }
  
  return leadInfo;
}

