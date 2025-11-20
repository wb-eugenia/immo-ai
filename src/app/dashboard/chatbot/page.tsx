'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import ChatbotWizard from '@/components/chatbot/ChatbotWizard'
import AgencyInfoForm, { AgencyInfo } from '@/components/chatbot/AgencyInfoForm'
import { generateSystemPrompt, generateWelcomeMessage } from '@/utils/prompt-generator'

export default function ChatbotConfigPage() {
  const router = useRouter()
  const [config, setConfig] = useState<any>(null)
  const [organization, setOrganization] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showAgencyForm, setShowAgencyForm] = useState(false)
  const [showWizard, setShowWizard] = useState(false)
  const [wizardConfig, setWizardConfig] = useState<any>(null)
  const [agencyInfo, setAgencyInfo] = useState<AgencyInfo | null>(null)

  useEffect(() => {
    fetchConfig()
    fetchOrganization()
  }, [])

  const fetchOrganization = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/organizations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json() as any[]
        if (data.length > 0) {
          setOrganization(data[0])
          // Vérifie si les infos de l'agence sont complètes
          if (data[0].agency_info) {
            try {
              setAgencyInfo(JSON.parse(data[0].agency_info))
            } catch (e) {
              // Ignore si JSON invalide
            }
          }
        }
      }
    } catch (error) {
      console.error('Error fetching organization:', error)
    }
  }

  const fetchConfig = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot/config`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch config')
      }

      const data = await response.json() as any
      setConfig(data)
      
      // Si pas de configuration wizard, vérifier d'abord les infos de l'agence
      const wizardData = data.wizard_config || data.conversation_scenarios
      if (!wizardData) {
        // Vérifie si les infos de l'agence sont complètes
        if (!agencyInfo || !agencyInfo.agencyName) {
          setShowAgencyForm(true)
        } else {
          setShowWizard(true)
        }
      } else {
        try {
          setWizardConfig(JSON.parse(wizardData))
        } catch (e) {
          setShowWizard(true)
        }
      }
    } catch (error) {
      console.error('Error fetching config:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAgencyInfoSave = async (info: AgencyInfo) => {
    try {
      const token = localStorage.getItem('token')
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/organizations`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          agency_info: JSON.stringify(info),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save agency info')
      }

      setAgencyInfo(info)
      
      // Si le chatbot est déjà configuré, régénère le prompt avec les nouvelles infos
      if (wizardConfig) {
        const systemPrompt = generateSystemPrompt(wizardConfig, info)
        const welcomeMessage = generateWelcomeMessage(wizardConfig, info)
        
        const configResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot/config`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            system_prompt: systemPrompt,
            welcome_message: welcomeMessage,
          }),
        })
        
        if (configResponse.ok) {
          const updatedConfig = await configResponse.json()
          setConfig(updatedConfig)
        }
      }
      
      setShowAgencyForm(false)
      if (!wizardConfig) {
        setShowWizard(true)
      }
      alert('Informations de l\'agence enregistrées ! Le prompt du chatbot a été mis à jour.')
    } catch (error) {
      console.error('Error saving agency info:', error)
      alert('Erreur lors de la sauvegarde')
    }
  }

  const handleAgencyInfoSkip = () => {
    setShowAgencyForm(false)
    setShowWizard(true)
  }

  const handleWizardComplete = async (wizardData: any) => {
    try {
      const token = localStorage.getItem('token')
      
      // Génère automatiquement le prompt système avec les infos de l'agence
      const systemPrompt = generateSystemPrompt(wizardData, agencyInfo)
      const welcomeMessage = generateWelcomeMessage(wizardData, agencyInfo)

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot/config`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wizard_config: JSON.stringify(wizardData),
          system_prompt: systemPrompt,
          welcome_message: welcomeMessage,
          bot_name: agencyInfo?.agencyName || 'Assistant Immobilier',
          openai_model: 'gpt-4',
          temperature: 0.7,
          max_tokens: 500,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save config')
      }

      const data = await response.json() as any
      setConfig(data)
      setWizardConfig(wizardData)
      setShowWizard(false)
      alert('Configuration créée avec succès ! Votre chatbot est maintenant prêt.')
    } catch (error) {
      console.error('Error saving wizard config:', error)
      alert('Erreur lors de la sauvegarde')
    }
  }

  const handleEditWizard = () => {
    setShowWizard(true)
  }

  const handleEditAgencyInfo = () => {
    setShowAgencyForm(true)
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-900">Chargement...</div>
  }

  // Affiche le formulaire d'informations de l'agence en premier
  if (showAgencyForm) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Informations sur votre agence</h1>
          <p className="mt-2 text-sm text-gray-600">
            Pour personnaliser au mieux votre assistant immobilier, renseignez quelques informations sur votre agence.
            Ces données permettront au chatbot de donner des réponses plus pertinentes.
          </p>
        </div>
        <AgencyInfoForm
          initialData={agencyInfo || undefined}
          onSave={handleAgencyInfoSave}
          onSkip={handleAgencyInfoSkip}
        />
      </div>
    )
  }

  // Affiche le wizard si pas de config ou si l'utilisateur veut le modifier
  if (showWizard) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Configuration de votre Chatbot</h1>
          <p className="mt-2 text-sm text-gray-600">
            Configurez votre chatbot en 3 étapes simples. Nous générons automatiquement le prompt pour vous.
          </p>
        </div>
        <ChatbotWizard
          onComplete={handleWizardComplete}
          initialConfig={wizardConfig}
        />
      </div>
    )
  }

  // Affiche la vue de la configuration existante
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Configuration Chatbot</h1>
          <p className="mt-2 text-sm text-gray-600">
            Votre chatbot est configuré et prêt à l'emploi
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleEditAgencyInfo}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
          >
            Modifier infos agence
          </button>
          <button
            onClick={handleEditWizard}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Modifier la configuration
          </button>
        </div>
      </div>

      {/* Informations de l'agence */}
      {agencyInfo && (
        <div className="bg-white shadow rounded-lg p-6 space-y-4 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Informations de l'agence</h2>
            <button
              onClick={handleEditAgencyInfo}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Modifier
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Nom de l'agence</p>
              <p className="text-gray-900 font-medium">{agencyInfo.agencyName}</p>
            </div>
            {(agencyInfo.address || agencyInfo.city) && (
              <div>
                <p className="text-sm text-gray-500">Adresse</p>
                <p className="text-gray-900">
                  {[agencyInfo.address, agencyInfo.postalCode, agencyInfo.city]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            )}
            {agencyInfo.email && (
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-900">{agencyInfo.email}</p>
              </div>
            )}
            {agencyInfo.phone && (
              <div>
                <p className="text-sm text-gray-500">Téléphone</p>
                <p className="text-gray-900">{agencyInfo.phone}</p>
              </div>
            )}
            {agencyInfo.propertyTypes && agencyInfo.propertyTypes.length > 0 && (
              <div>
                <p className="text-sm text-gray-500">Types de biens</p>
                <p className="text-gray-900">{agencyInfo.propertyTypes.join(', ')}</p>
              </div>
            )}
            {agencyInfo.geographicZones && (
              <div>
                <p className="text-sm text-gray-500">Zones géographiques</p>
                <p className="text-gray-900">{agencyInfo.geographicZones}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {wizardConfig && (
        <div className="bg-white shadow rounded-lg p-6 space-y-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Configuration actuelle</h2>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Objectif</h3>
            <p className="text-gray-900">
              {wizardConfig.objective === 'leads' && 'Récupérer plus de leads'}
              {wizardConfig.objective === 'guide' && 'Guider les clients dans la découverte de biens'}
              {wizardConfig.objective === 'faq' && 'Répondre automatiquement aux questions fréquentes'}
              {wizardConfig.objective === 'other' && wizardConfig.customObjective}
            </p>
          </div>

          {wizardConfig.questions && wizardConfig.questions.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Questions de qualification</h3>
              <ul className="list-disc list-inside space-y-1">
                {wizardConfig.questions.map((q: string, i: number) => (
                  <li key={i} className="text-gray-900">{q}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Source de données</h3>
            <p className="text-gray-900">
              {wizardConfig.dataSource?.type === 'google_sheets' && 'Google Sheets'}
              {wizardConfig.dataSource?.type === 'airtable' && 'Airtable'}
              {wizardConfig.dataSource?.type === 'none' && 'Aucune (IA uniquement)'}
            </p>
          </div>
        </div>
      )}

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Prompt système généré</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
            {config?.system_prompt || 'Aucun prompt généré'}
          </pre>
        </div>
        <p className="text-sm text-gray-600 mt-4">
          Ce prompt a été généré automatiquement à partir de vos choix et des informations de votre agence.
          Vous n'avez pas besoin de le modifier.
        </p>
      </div>
    </div>
  )
}
