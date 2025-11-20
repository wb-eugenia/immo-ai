'use client'

import { useState } from 'react'

interface ChatbotWizardProps {
  onComplete: (config: ChatbotConfig) => void
  initialConfig?: any
}

interface ChatbotConfig {
  objective: string
  customObjective?: string
  questions: string[]
  dataSource?: {
    type: 'google_sheets' | 'airtable' | 'none'
    connected: boolean
  }
}

const OBJECTIVES = [
  {
    id: 'leads',
    label: 'Récupérer plus de leads',
    description: 'Qualifier et collecter les informations de vos prospects',
  },
  {
    id: 'guide',
    label: 'Guider les clients dans la découverte de biens',
    description: 'Aider vos clients à trouver le bien qui leur correspond',
  },
  {
    id: 'faq',
    label: 'Répondre automatiquement aux questions fréquentes (FAQ)',
    description: 'Automatiser les réponses aux questions courantes',
  },
  {
    id: 'other',
    label: 'Autre',
    description: 'Décrivez votre besoin particulier',
  },
]

export default function ChatbotWizard({ onComplete, initialConfig }: ChatbotWizardProps) {
  const [step, setStep] = useState(1)
  const [config, setConfig] = useState<ChatbotConfig>({
    objective: initialConfig?.objective || '',
    customObjective: initialConfig?.customObjective || '',
    questions: initialConfig?.questions || [],
    dataSource: initialConfig?.dataSource || { type: 'none', connected: false },
  })

  const handleObjectiveSelect = (objectiveId: string) => {
    setConfig({
      ...config,
      objective: objectiveId,
      customObjective: objectiveId === 'other' ? config.customObjective : '',
    })
  }

  const handleCustomObjectiveChange = (value: string) => {
    setConfig({ ...config, customObjective: value })
  }

  const addQuestion = () => {
    setConfig({
      ...config,
      questions: [...config.questions, ''],
    })
  }

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...config.questions]
    newQuestions[index] = value
    setConfig({ ...config, questions: newQuestions })
  }

  const removeQuestion = (index: number) => {
    const newQuestions = config.questions.filter((_, i) => i !== index)
    setConfig({ ...config, questions: newQuestions })
  }

  const handleNext = () => {
    if (step === 1) {
      if (!config.objective || (config.objective === 'other' && !config.customObjective)) {
        alert('Veuillez sélectionner ou décrire un objectif')
        return
      }
    } else if (step === 2) {
      if (config.questions.length === 0 || config.questions.some(q => !q.trim())) {
        alert('Veuillez ajouter au moins une question valide')
        return
      }
    }
    setStep(step + 1)
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

  const handleComplete = () => {
    onComplete(config)
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Étape {step} sur 3</span>
          <span className="text-sm text-gray-500">
            {Math.round((step / 3) * 100)}% complété
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step 1: Objective */}
      {step === 1 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Pourquoi souhaitez-vous utiliser un chatbot ?
          </h2>
          <p className="text-gray-600 mb-6">
            Sélectionnez l'objectif principal de votre chatbot
          </p>

          <div className="space-y-4">
            {OBJECTIVES.map((obj) => (
              <div
                key={obj.id}
                onClick={() => handleObjectiveSelect(obj.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  config.objective === obj.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start">
                  <input
                    type="radio"
                    checked={config.objective === obj.id}
                    onChange={() => handleObjectiveSelect(obj.id)}
                    className="mt-1 mr-3"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{obj.label}</h3>
                    <p className="text-sm text-gray-600 mt-1">{obj.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {config.objective === 'other' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Décrivez votre besoin particulier
                </label>
                <textarea
                  value={config.customObjective || ''}
                  onChange={(e) => handleCustomObjectiveChange(e.target.value)}
                  placeholder="Ex: Gérer les visites, prendre des rendez-vous, informer sur les financements..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                />
              </div>
            )}
          </div>

          <div className="flex justify-end mt-8">
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Suivant
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Questions */}
      {step === 2 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Questions de qualification
          </h2>
          <p className="text-gray-600 mb-6">
            Quelles questions voulez-vous que le chatbot pose à vos prospects pour mieux les
            qualifier ou les aider ?
          </p>

          <div className="space-y-4 mb-6">
            {config.questions.map((question, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => updateQuestion(index, e.target.value)}
                    placeholder={`Question ${index + 1} (ex: "Quel est votre budget ?")`}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                {config.questions.length > 1 && (
                  <button
                    onClick={() => removeQuestion(index)}
                    className="px-4 py-3 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    type="button"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={addQuestion}
            type="button"
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <span className="text-xl">+</span>
            <span>Ajouter une question</span>
          </button>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <strong>Astuce :</strong> Posez des questions claires et utiles comme "Quel est votre
              budget ?", "Quel type de bien recherchez-vous ?", "Dans quelle ville ?"
            </p>
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Précédent
            </button>
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Suivant
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Data Sources */}
      {step === 3 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Sources de données (optionnel)
          </h2>
          <p className="text-gray-600 mb-6">
            Connectez vos listings de biens pour que le chatbot puisse les utiliser lors des
            conversations
          </p>

          <div className="space-y-4 mb-6">
            <div
              onClick={() =>
                setConfig({
                  ...config,
                  dataSource: { type: 'google_sheets', connected: false },
                })
              }
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                config.dataSource?.type === 'google_sheets'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Google Sheets</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Connectez une feuille de calcul avec vos biens disponibles
                  </p>
                </div>
                {config.dataSource?.type === 'google_sheets' && (
                  <span className="text-blue-600 font-medium">Sélectionné</span>
                )}
              </div>
            </div>

            <div
              onClick={() =>
                setConfig({
                  ...config,
                  dataSource: { type: 'airtable', connected: false },
                })
              }
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                config.dataSource?.type === 'airtable'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Airtable</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Connectez votre base Airtable avec vos listings
                  </p>
                </div>
                {config.dataSource?.type === 'airtable' && (
                  <span className="text-blue-600 font-medium">Sélectionné</span>
                )}
              </div>
            </div>

            <div
              onClick={() =>
                setConfig({
                  ...config,
                  dataSource: { type: 'none', connected: false },
                })
              }
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                config.dataSource?.type === 'none'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Aucune source</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Le chatbot utilisera uniquement les informations fournies par l'IA
                  </p>
                </div>
                {config.dataSource?.type === 'none' && (
                  <span className="text-blue-600 font-medium">Sélectionné</span>
                )}
              </div>
            </div>
          </div>

          {config.dataSource?.type !== 'none' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Note :</strong> Vous pourrez connecter votre source de données après la
                configuration initiale dans la section "Intégrations".
              </p>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Précédent
            </button>
            <button
              onClick={handleComplete}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Finaliser la configuration
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

