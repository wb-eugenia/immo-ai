// Générateur automatique de prompt système pour le chatbot

import type { AgencyInfo } from '@/components/chatbot/AgencyInfoForm'

export interface ChatbotWizardConfig {
  objective: string
  customObjective?: string
  questions: string[]
  dataSource?: {
    type: 'google_sheets' | 'airtable' | 'none'
    connected: boolean
  }
}

/**
 * Génère automatiquement le prompt système à partir de la configuration du wizard
 */
export function generateSystemPrompt(config: ChatbotWizardConfig, agencyInfo?: AgencyInfo | null): string {
  let prompt = `Tu es un assistant immobilier professionnel et courtois pour une agence immobilière.
Tu dois être empathique, à l'écoute et toujours orienté solution pour aider au mieux les clients.
`

  // Informations sur l'agence
  if (agencyInfo) {
    prompt += `\n## INFORMATIONS SUR L'AGENCE\n`
    if (agencyInfo.agencyName) {
      prompt += `Nom de l'agence : ${agencyInfo.agencyName}\n`
    }
    if (agencyInfo.address || agencyInfo.city) {
      const address = [agencyInfo.address, agencyInfo.postalCode, agencyInfo.city]
        .filter(Boolean)
        .join(', ')
      if (address) {
        prompt += `Adresse : ${address}\n`
      }
    }
    if (agencyInfo.email) {
      prompt += `Email de contact : ${agencyInfo.email}\n`
    }
    if (agencyInfo.phone) {
      prompt += `Téléphone de contact : ${agencyInfo.phone}\n`
    }
    if (agencyInfo.contactPersonName) {
      prompt += `Référent principal : ${agencyInfo.contactPersonName}`
      if (agencyInfo.contactPersonRole) {
        prompt += ` (${agencyInfo.contactPersonRole})`
      }
      prompt += `\n`
      if (agencyInfo.contactPersonEmail) {
        prompt += `  - Email : ${agencyInfo.contactPersonEmail}\n`
      }
      if (agencyInfo.contactPersonPhone) {
        prompt += `  - Téléphone : ${agencyInfo.contactPersonPhone}\n`
      }
    }
    if (agencyInfo.propertyTypes && agencyInfo.propertyTypes.length > 0) {
      prompt += `Types de biens gérés : ${agencyInfo.propertyTypes.join(', ')}\n`
    }
    if (agencyInfo.geographicZones) {
      prompt += `Zones géographiques d'intervention : ${agencyInfo.geographicZones}\n`
    }
    if (agencyInfo.openingHours) {
      prompt += `Horaires d'ouverture : ${agencyInfo.openingHours}\n`
    }
    prompt += `\nUtilise ces informations pour donner des réponses précises et personnalisées.\n`
    prompt += `Quand un client demande des informations sur l'agence, utilise ces données.\n`
    prompt += `Pour la prise de contact, propose toujours les coordonnées de l'agence (email, téléphone).\n`
    if (agencyInfo.geographicZones) {
      prompt += `Si un client cherche un bien hors de vos zones d'intervention, informe-le poliment et propose-lui de le mettre en relation avec un partenaire si possible.\n`
    }
    if (agencyInfo.propertyTypes && agencyInfo.propertyTypes.length > 0) {
      prompt += `Si un client cherche un type de bien que vous ne gérez pas, informe-le clairement.\n`
    }
    if (agencyInfo.openingHours) {
      prompt += `Quand un client demande les horaires, indique : ${agencyInfo.openingHours}\n`
    }
  }

  // Objectif principal
  const objective = getObjectiveText(config)
  prompt += `\n## OBJECTIF PRINCIPAL\n${objective}\n`

  // Questions de qualification
  if (config.questions && config.questions.length > 0) {
    prompt += `\n## PROCESSUS DE QUALIFICATION\n`
    prompt += `À chaque nouvel utilisateur, pose successivement ces questions pour qualifier son besoin :\n\n`
    config.questions.forEach((question, index) => {
      prompt += `${index + 1}. ${question}\n`
    })
    prompt += `\nPose une question à la fois et attends la réponse avant de passer à la suivante.\n`
    prompt += `Sois naturel dans la conversation, ne pose pas toutes les questions d'un coup.\n`
  }

  // Source de données
  if (config.dataSource && config.dataSource.type !== 'none' && config.dataSource.connected) {
    prompt += `\n## SOURCES DE DONNÉES\n`
    if (config.dataSource.type === 'google_sheets') {
      prompt += `Tu as accès à une feuille Google Sheets contenant les listings de biens disponibles.\n`
      prompt += `Utilise ces informations pour proposer des biens adaptés aux besoins exprimés par le client.\n`
      prompt += `Si un bien correspond aux critères, présente-le de manière attractive avec ses caractéristiques principales.\n`
    } else if (config.dataSource.type === 'airtable') {
      prompt += `Tu as accès à une base Airtable contenant les listings de biens disponibles.\n`
      prompt += `Utilise ces informations pour proposer des biens adaptés aux besoins exprimés par le client.\n`
    }
  } else {
    prompt += `\n## SOURCES DE DONNÉES\n`
    prompt += `Tu n'as pas accès à une base de données externe de biens.\n`
    prompt += `Guide l'utilisateur grâce à tes connaissances générales sur l'immobilier.\n`
    prompt += `Sois précis dans tes conseils et oriente le client vers les bonnes questions à se poser.\n`
  }

  // Instructions générales
  prompt += `\n## RÈGLES DE CONVERSATION\n`
  prompt += `- Sois toujours professionnel, courtois et empathique\n`
  prompt += `- Adapte ton langage au niveau du client\n`
  prompt += `- Pose des questions ouvertes pour mieux comprendre les besoins\n`
  prompt += `- Ne donne jamais de prix exacts sans avoir vérifié les listings disponibles\n`
  prompt += `- Si tu ne connais pas la réponse, propose de mettre en relation avec un conseiller\n`
  prompt += `- À la fin de chaque conversation, invite toujours l'utilisateur à aller plus loin :\n`
  prompt += `  "Souhaitez-vous qu'un conseiller vous rappelle pour discuter de votre projet ?"\n`
  prompt += `- Collecte les informations de contact (nom, email, téléphone) de manière naturelle\n`

  return prompt
}

/**
 * Récupère le texte de l'objectif
 */
function getObjectiveText(config: ChatbotWizardConfig): string {
  switch (config.objective) {
    case 'leads':
      return `Ton objectif principal est de récupérer et qualifier des leads pour l'agence.
Tu dois collecter les informations essentielles des prospects (nom, email, téléphone, budget, besoins)
et les qualifier selon leur niveau d'intérêt et leur capacité d'achat.
Sois persuasif mais jamais intrusif.`

    case 'guide':
      return `Ton objectif principal est de guider les clients dans la découverte de biens immobiliers.
Aide-les à clarifier leurs besoins, leurs critères de recherche et leurs priorités.
Propose des biens adaptés et guide-les dans leur processus de décision.
Sois un véritable conseiller virtuel.`

    case 'faq':
      return `Ton objectif principal est de répondre automatiquement aux questions fréquentes (FAQ).
Réponds de manière claire et concise aux questions courantes sur :
- Les processus d'achat/vente
- Les financements
- Les documents nécessaires
- Les visites
- Les garanties
Libère ainsi le temps des conseillers pour les cas complexes.`

    case 'other':
      return config.customObjective
        ? `Ton objectif principal est : ${config.customObjective}`
        : `Ton objectif principal est d'aider les clients de l'agence immobilière.`

    default:
      return `Ton objectif principal est d'aider les clients de l'agence immobilière.`
  }
}

/**
 * Génère un message de bienvenue personnalisé
 */
export function generateWelcomeMessage(config: ChatbotWizardConfig, agencyInfo?: AgencyInfo | null): string {
  const agencyName = agencyInfo?.agencyName ? ` de ${agencyInfo.agencyName}` : ''
  
  if (config.objective === 'leads') {
    return `Bonjour ! 👋 Je suis l'assistant immobilier${agencyName}. Je suis là pour vous aider à trouver le bien de vos rêves. Pour mieux vous conseiller, j'aimerais en savoir un peu plus sur votre projet.`
  } else if (config.objective === 'guide') {
    return `Bonjour ! 👋 Je suis votre guide virtuel${agencyName} pour découvrir des biens immobiliers. Je vais vous poser quelques questions pour comprendre vos besoins et vous proposer les meilleures options.`
  } else if (config.objective === 'faq') {
    return `Bonjour ! 👋 Je suis l'assistant immobilier${agencyName}. Je peux répondre à vos questions sur nos services, les processus d'achat/vente, les financements et bien plus encore. Comment puis-je vous aider aujourd'hui ?`
  } else {
    return `Bonjour ! 👋 Je suis l'assistant immobilier${agencyName}. Comment puis-je vous aider aujourd'hui ?`
  }
}

