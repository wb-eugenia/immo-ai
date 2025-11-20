'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function IntegrationsPage() {
  const router = useRouter()
  const [credentials, setCredentials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedService, setSelectedService] = useState<string>('')

  useEffect(() => {
    fetchCredentials()
  }, [])

  const fetchCredentials = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/credentials`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch credentials')
      }

      const data = await response.json() as any
      setCredentials(data)
    } catch (error) {
      console.error('Error fetching credentials:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    const formData = new FormData(e.target as HTMLFormElement)

    const serviceType = selectedService
    const creds: any = {}

    // Récupère les credentials selon le service
    if (serviceType === 'telegram') {
      creds.bot_token = formData.get('bot_token')
    } else if (serviceType === 'whatsapp') {
      creds.phone_number_id = formData.get('phone_number_id')
      creds.access_token = formData.get('access_token')
    } else if (serviceType === 'instagram') {
      creds.page_id = formData.get('page_id')
      creds.access_token = formData.get('access_token')
    } else if (serviceType === 'google_sheets') {
      creds.access_token = formData.get('access_token')
      creds.refresh_token = formData.get('refresh_token')
      creds.spreadsheet_id = formData.get('spreadsheet_id')
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/credentials`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_type: serviceType,
          credentials: creds,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save credentials')
      }

      alert('Intégration configurée avec succès !')
      setShowForm(false)
      fetchCredentials()
    } catch (error) {
      console.error('Error saving credentials:', error)
      alert('Erreur lors de la configuration')
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-900">Chargement...</div>
  }

  const services = [
    { id: 'telegram', name: 'Telegram', icon: '📱', color: 'blue' },
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: 'green' },
    { id: 'instagram', name: 'Instagram', icon: '📷', color: 'pink' },
    { id: 'line', name: 'Line', icon: '💚', color: 'green' },
    { id: 'wechat', name: 'WeChat', icon: '💬', color: 'green' },
    { id: 'google_sheets', name: 'Google Sheets', icon: '📊', color: 'yellow' },
  ]

  const connectedServices = credentials.map((c: any) => c.service_type)

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Intégrations</h1>
        <p className="mt-2 text-sm text-gray-600">
          Connectez vos canaux de messagerie et services externes
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const isConnected = connectedServices.includes(service.id)
          return (
            <div
              key={service.id}
              className={`bg-white rounded-lg shadow p-6 border-2 ${
                isConnected ? 'border-green-500' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{service.icon}</span>
                  <h3 className="text-lg font-medium text-gray-900">{service.name}</h3>
                </div>
                {isConnected && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Connecté
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  setSelectedService(service.id)
                  setShowForm(true)
                }}
                className={`w-full py-2 px-4 rounded-md text-sm font-medium ${
                  isConnected
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : `bg-${service.color}-600 text-white hover:bg-${service.color}-700`
                }`}
              >
                {isConnected ? 'Reconfigurer' : 'Connecter'}
              </button>
            </div>
          )
        })}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">
              Configurer {services.find((s) => s.id === selectedService)?.name}
            </h2>
            <form onSubmit={handleConnect} className="space-y-4">
              {selectedService === 'telegram' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bot Token
                    </label>
                    <input
                      name="bot_token"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                      placeholder="123456:ABC-DEF..."
                    />
                  </div>
                </>
              )}

              {selectedService === 'whatsapp' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number ID
                    </label>
                    <input
                      name="phone_number_id"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                      placeholder="123456789012345"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Access Token
                    </label>
                    <input
                      name="access_token"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                      placeholder="EAAxxxxxxxxxxxxx"
                    />
                  </div>
                </>
              )}

              {selectedService === 'instagram' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Page ID (Instagram Business Account)
                    </label>
                    <input
                      name="page_id"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                      placeholder="123456789012345"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      L'ID de votre page Facebook connectée à Instagram
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Access Token
                    </label>
                    <input
                      name="access_token"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                      placeholder="EAAxxxxxxxxxxxxx"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Token d'accès avec les permissions instagram_basic et instagram_manage_messages
                    </p>
                  </div>
                </>
              )}

              {selectedService === 'google_sheets' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Access Token
                    </label>
                    <input
                      name="access_token"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Refresh Token
                    </label>
                    <input
                      name="refresh_token"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Spreadsheet ID
                    </label>
                    <input
                      name="spreadsheet_id"
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

