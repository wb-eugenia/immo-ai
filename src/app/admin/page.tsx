'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getApiEndpoint, getApiUrl } from '@/utils/api'

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState<any>(null)
  const [organizations, setOrganizations] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [loadingData, setLoadingData] = useState(false)
  const [webhookBaseUrl, setWebhookBaseUrl] = useState('')
  const [telegramBotToken, setTelegramBotToken] = useState('')
  const [webhookStatus, setWebhookStatus] = useState<Record<string, string>>({})
  const [n8nWebhooks, setN8nWebhooks] = useState<Record<string, { url: string; active: boolean }>>({
    telegram: { url: '', active: true },
    whatsapp: { url: '', active: true },
    instagram: { url: '', active: true },
  })
  const [savingN8n, setSavingN8n] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [errorDetails, setErrorDetails] = useState<string[]>([])

  useEffect(() => {
    // Vérifie si l'admin est déjà authentifié
    const adminAuth = localStorage.getItem('admin_authenticated')
    if (adminAuth === 'true') {
      setIsAuthenticated(true)
      // Détermine l'URL de base pour les webhooks
      if (typeof window !== 'undefined') {
        const apiUrl = getApiUrl()
        setWebhookBaseUrl(apiUrl)
      }
      fetchAdminData()
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (password === '1234') {
      localStorage.setItem('admin_authenticated', 'true')
      setIsAuthenticated(true)
      fetchAdminData()
    } else {
      setError('Mot de passe incorrect')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated')
    setIsAuthenticated(false)
    setStats(null)
    setOrganizations([])
    setUsers([])
  }

  const fetchAdminData = async () => {
    setLoadingData(true)
    setHasError(false) // Réinitialise l'état d'erreur au début
    const currentErrors: string[] = []
    let errorOccurred = false
    try {
      const headers = {
        'X-Admin-Password': '1234',
      }

      // Utilise getApiEndpoint pour construire les URLs correctement
      const apiBaseUrl = webhookBaseUrl || getApiUrl()

      // Récupère les statistiques globales
      try {
        const statsResponse = await fetch(`${apiBaseUrl}/api/admin/stats`, { headers })
        if (statsResponse.ok) {
          const statsData = await statsResponse.json()
          setStats(statsData)
        } else {
          const message = `Stats: ${statsResponse.status} ${statsResponse.statusText}`
          console.error('Failed to fetch stats:', statsResponse.status, statsResponse.statusText)
          errorOccurred = true
          currentErrors.push(message)
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
        errorOccurred = true
        currentErrors.push(`Stats: ${(error as Error).message || 'Erreur inconnue'}`)
      }

      // Récupère toutes les organisations
      try {
        const orgsResponse = await fetch(`${apiBaseUrl}/api/admin/organizations`, { headers })
        if (orgsResponse.ok) {
          const orgsData = await orgsResponse.json() as any[]
          setOrganizations(orgsData)
        } else {
          const message = `Organisations: ${orgsResponse.status} ${orgsResponse.statusText}`
          console.error('Failed to fetch organizations:', orgsResponse.status, orgsResponse.statusText)
          errorOccurred = true
          currentErrors.push(message)
        }
      } catch (error) {
        console.error('Error fetching organizations:', error)
        errorOccurred = true
        currentErrors.push(`Organisations: ${(error as Error).message || 'Erreur inconnue'}`)
      }

      // Récupère tous les utilisateurs
      try {
        const usersResponse = await fetch(`${apiBaseUrl}/api/admin/users`, { headers })
        if (usersResponse.ok) {
          const usersData = await usersResponse.json() as any[]
          setUsers(usersData)
        } else {
          const message = `Utilisateurs: ${usersResponse.status} ${usersResponse.statusText}`
          console.error('Failed to fetch users:', usersResponse.status, usersResponse.statusText)
          errorOccurred = true
          currentErrors.push(message)
        }
      } catch (error) {
        console.error('Error fetching users:', error)
        errorOccurred = true
        currentErrors.push(`Utilisateurs: ${(error as Error).message || 'Erreur inconnue'}`)
      }

      // Récupère les webhooks n8n
      try {
        const n8nResponse = await fetch(`${apiBaseUrl}/api/admin/n8n-webhooks`, { headers })
        if (n8nResponse.ok) {
          const n8nData = await n8nResponse.json() as any[]
          const webhooksMap: Record<string, { url: string; active: boolean }> = {}
          n8nData.forEach((wh: any) => {
            webhooksMap[wh.service_type] = {
              url: wh.webhook_url || '',
              active: wh.is_active === 1,
            }
          })
          setN8nWebhooks(webhooksMap)
        } else {
          const message = `n8n webhooks: ${n8nResponse.status} ${n8nResponse.statusText}`
          console.error('Failed to fetch n8n webhooks:', n8nResponse.status, n8nResponse.statusText)
          errorOccurred = true
          currentErrors.push(message)
        }
      } catch (error) {
        console.error('Error fetching n8n webhooks:', error)
        errorOccurred = true
        currentErrors.push(`n8n webhooks: ${(error as Error).message || 'Erreur inconnue'}`)
      }

      // Met à jour l'état d'erreur seulement à la fin
      setHasError(errorOccurred)
      setErrorDetails(currentErrors)
      // Log pour débogage
      if (errorOccurred) {
        console.log('Erreurs détectées lors du chargement des données admin:', currentErrors)
      } else {
        console.log('Toutes les requêtes admin ont réussi')
      }
    } catch (error) {
      console.error('Error fetching admin data:', error)
      setHasError(true)
      setErrorDetails([error instanceof Error ? error.message : 'Erreur inconnue'])
      const apiBaseUrl = webhookBaseUrl || getApiUrl()
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        alert(`Erreur de connexion au serveur.\n\nAssurez-vous que le Worker est en cours d'exécution sur:\n${apiBaseUrl}\n\nEn développement local, exécutez:\nnpm run dev:worker`)
      } else {
        alert('Erreur lors du chargement des données: ' + (error instanceof Error ? error.message : 'Erreur inconnue'))
      }
    } finally {
      setLoadingData(false)
    }
  }

  const checkTelegramWebhookStatus = async () => {
    if (!telegramBotToken) {
      alert('Veuillez remplir le Bot Token')
      return
    }
    try {
      const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/getWebhookInfo`)
      const data = await response.json() as { ok?: boolean; result?: { url?: string; last_error_date?: number; last_error_message?: string; pending_update_count?: number }; description?: string }
      if (data.ok && data.result) {
        const info = data.result
        if (info.url) {
          const status = `URL: ${info.url}\nDernière erreur: ${info.last_error_date ? new Date(info.last_error_date * 1000).toLocaleString() : 'Aucune'}\nErreur: ${info.last_error_message || 'Aucune'}\nPending updates: ${info.pending_update_count || 0}`
          setWebhookStatus({ ...webhookStatus, telegram_info: status })
        } else {
          setWebhookStatus({ ...webhookStatus, telegram_info: '⚠️ Aucun webhook configuré' })
        }
      } else {
        setWebhookStatus({ ...webhookStatus, telegram_info: '❌ Erreur: ' + (data.description || 'Erreur inconnue') })
      }
    } catch (error) {
      setWebhookStatus({ ...webhookStatus, telegram_info: '❌ Erreur: ' + (error instanceof Error ? error.message : 'Erreur inconnue') })
    }
  }

  const saveN8nWebhook = async (serviceType: string) => {
    setSavingN8n(true)
    try {
      const apiBaseUrl = webhookBaseUrl || getApiUrl()

      const headers = {
        'X-Admin-Password': '1234',
        'Content-Type': 'application/json',
      }

      const webhook = n8nWebhooks[serviceType]
      const response = await fetch(`${apiBaseUrl}/api/admin/n8n-webhooks`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          service_type: serviceType,
          webhook_url: webhook.url,
          is_active: webhook.active ? 1 : 0,
        }),
      })

      if (response.ok) {
        setWebhookStatus({ ...webhookStatus, [`n8n_${serviceType}`]: '✓ Sauvegardé !' })
        setTimeout(() => {
          setWebhookStatus((prev) => {
            const newStatus = { ...prev }
            delete newStatus[`n8n_${serviceType}`]
            return newStatus
          })
        }, 2000)
      } else {
        const errorText = await response.text()
        console.error('Error response:', response.status, errorText)
        alert(`Erreur lors de la sauvegarde: ${response.status} ${response.statusText}\n\n${errorText}`)
      }
    } catch (error) {
      console.error('Error saving n8n webhook:', error)
      const apiBaseUrl = webhookBaseUrl || getApiUrl()
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        alert(`Erreur de connexion au serveur.\n\nAssurez-vous que le Worker est en cours d'exécution sur:\n${apiBaseUrl}\n\nEn développement local, exécutez:\nnpm run dev:worker`)
      } else {
        alert('Erreur lors de la sauvegarde: ' + (error instanceof Error ? error.message : 'Erreur inconnue'))
      }
    } finally {
      setSavingN8n(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Admin Dashboard
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Accès réservé aux administrateurs
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Entrez le mot de passe admin"
              />
            </div>
            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Se connecter
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Super Admin</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Message d'aide si erreur de connexion */}
        {!loadingData && hasError && (
          <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 space-y-2">
            <p className="text-sm text-yellow-800">
              <strong>⚠️ Worker non accessible</strong>
            </p>
            <p className="text-sm text-yellow-700">
              URL actuelle: <code className="bg-yellow-100 px-1 rounded">{webhookBaseUrl || getApiUrl()}</code>
            </p>
            {errorDetails.length > 0 && (
              <div className="text-sm text-yellow-700">
                <p>Erreurs détectées :</p>
                <ul className="list-disc list-inside">
                  {errorDetails.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-xs text-yellow-600">Ouvrez la console du navigateur (F12) pour plus de détails.</p>
            <div className="flex gap-2">
              <button
                onClick={fetchAdminData}
                className="px-3 py-1 text-sm bg-yellow-200 text-yellow-900 rounded hover:bg-yellow-300"
              >
                Réessayer
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem('admin_authenticated')
                  setIsAuthenticated(false)
                }}
                className="px-3 py-1 text-sm bg-white border border-yellow-300 rounded hover:bg-yellow-100"
              >
                Se reconnecter
              </button>
            </div>
            <p className="text-sm text-yellow-700">
              En développement local, démarrez le Worker avec: <code className="bg-yellow-100 px-1 rounded">npm run dev:worker</code>
            </p>
          </div>
        )}
        
        {loadingData ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chargement des données...</p>
          </div>
        ) : (
          <>
            {/* Statistiques globales */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <span className="text-3xl">🏢</span>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Organisations
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {stats?.totalOrganizations || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <span className="text-3xl">👥</span>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Utilisateurs
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {stats?.totalUsers || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <span className="text-3xl">💬</span>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Conversations
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {stats?.totalConversations || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <span className="text-3xl">📊</span>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Leads
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {stats?.totalLeads || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Liste des organisations */}
            <div className="bg-white shadow rounded-lg mb-8">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Organisations ({organizations.length})
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Téléphone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Créée le
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {organizations.map((org) => (
                        <tr key={org.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {org.name || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {org.email || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {org.phone || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {org.created_at
                              ? new Date(org.created_at * 1000).toLocaleDateString('fr-FR')
                              : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Configuration des Webhooks */}
            <div className="bg-white shadow rounded-lg mb-8">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Configuration des Webhooks
                </h3>
                
                <div className="space-y-4">
                  {/* URL de base */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL de base du Worker
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={webhookBaseUrl}
                        onChange={(e) => setWebhookBaseUrl(e.target.value)}
                        placeholder="https://your-worker.workers.dev"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <button
                        onClick={() => {
                          const defaultUrl = getApiUrl()
                          setWebhookBaseUrl(defaultUrl)
                        }}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                      >
                        Auto
                      </button>
                    </div>
                  </div>

                  {/* Telegram Webhook */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-medium text-gray-900 flex items-center gap-2">
                        <span>📱</span> Telegram
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">URL du Webhook</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            readOnly
                            value={`${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/telegram`}
                            className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm font-mono"
                          />
                          <button
                            onClick={() => {
                              const url = `${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/telegram`
                              navigator.clipboard.writeText(url)
                              setWebhookStatus({ ...webhookStatus, telegram: 'Copié !' })
                              setTimeout(() => setWebhookStatus({ ...webhookStatus, telegram: '' }), 2000)
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                          >
                            {webhookStatus.telegram || 'Copier'}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Bot Token (pour configurer automatiquement)</label>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            value={telegramBotToken}
                            onChange={(e) => setTelegramBotToken(e.target.value)}
                            placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                          />
                          <button
                            onClick={async () => {
                              if (!telegramBotToken || !webhookBaseUrl) {
                                alert('Veuillez remplir le Bot Token et l\'URL de base')
                                return
                              }
                              try {
                                const webhookUrl = `${webhookBaseUrl}/api/webhook/telegram`
                                const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/setWebhook`, {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ url: webhookUrl })
                                })
                                const data = await response.json() as { ok?: boolean; description?: string }
                                if (data.ok) {
                                  setWebhookStatus({ ...webhookStatus, telegram: '✓ Configuré !' })
                                  // Vérifie le statut après configuration
                                  setTimeout(() => checkTelegramWebhookStatus(), 1000)
                                } else {
                                  alert('Erreur: ' + (data.description || 'Erreur inconnue'))
                                }
                              } catch (error) {
                                alert('Erreur lors de la configuration: ' + (error instanceof Error ? error.message : 'Erreur inconnue'))
                              }
                            }}
                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                          >
                            Configurer
                          </button>
                          <button
                            onClick={async () => {
                              if (!telegramBotToken) {
                                alert('Veuillez remplir le Bot Token')
                                return
                              }
                              await checkTelegramWebhookStatus()
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                          >
                            Vérifier
                          </button>
                        </div>
                      </div>
                      {webhookStatus.telegram_info && (
                        <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                          <p className="font-medium text-gray-700">Statut du webhook:</p>
                          <p className="text-gray-600">{webhookStatus.telegram_info}</p>
                        </div>
                      )}
                      <p className="text-xs text-gray-500">
                        Commande manuelle: <code className="bg-gray-100 px-1 rounded">curl -X POST "https://api.telegram.org/bot&lt;TOKEN&gt;/setWebhook" -d "url={webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/telegram"</code>
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          🔗 URL Webhook N8N (optionnel)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={n8nWebhooks.telegram?.url || ''}
                            onChange={(e) => setN8nWebhooks({
                              ...n8nWebhooks,
                              telegram: { ...n8nWebhooks.telegram, url: e.target.value }
                            })}
                            placeholder="https://votre-n8n.com/webhook/telegram"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                          />
                          <label className="flex items-center gap-2 px-3">
                            <input
                              type="checkbox"
                              checked={n8nWebhooks.telegram?.active !== false}
                              onChange={(e) => setN8nWebhooks({
                                ...n8nWebhooks,
                                telegram: { ...n8nWebhooks.telegram, active: e.target.checked }
                              })}
                              className="rounded"
                            />
                            <span className="text-xs text-gray-600">Actif</span>
                          </label>
                          <button
                            onClick={() => saveN8nWebhook('telegram')}
                            disabled={savingN8n}
                            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm disabled:opacity-50"
                          >
                            {webhookStatus[`n8n_telegram`] || (savingN8n ? '...' : 'Sauvegarder')}
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Les données du webhook seront également envoyées à cette URL n8n
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Webhook */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-medium text-gray-900 flex items-center gap-2">
                        <span>💬</span> WhatsApp
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">URL du Webhook</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            readOnly
                            value={`${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/whatsapp`}
                            className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm font-mono"
                          />
                          <button
                            onClick={() => {
                              const url = `${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/whatsapp`
                              navigator.clipboard.writeText(url)
                              setWebhookStatus({ ...webhookStatus, whatsapp: 'Copié !' })
                              setTimeout(() => setWebhookStatus({ ...webhookStatus, whatsapp: '' }), 2000)
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                          >
                            {webhookStatus.whatsapp || 'Copier'}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Configurez cette URL dans Meta for Developers → WhatsApp → Configuration → Webhooks
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          🔗 URL Webhook N8N (optionnel)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={n8nWebhooks.whatsapp?.url || ''}
                            onChange={(e) => setN8nWebhooks({
                              ...n8nWebhooks,
                              whatsapp: { ...n8nWebhooks.whatsapp, url: e.target.value }
                            })}
                            placeholder="https://votre-n8n.com/webhook/whatsapp"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                          />
                          <label className="flex items-center gap-2 px-3">
                            <input
                              type="checkbox"
                              checked={n8nWebhooks.whatsapp?.active !== false}
                              onChange={(e) => setN8nWebhooks({
                                ...n8nWebhooks,
                                whatsapp: { ...n8nWebhooks.whatsapp, active: e.target.checked }
                              })}
                              className="rounded"
                            />
                            <span className="text-xs text-gray-600">Actif</span>
                          </label>
                          <button
                            onClick={() => saveN8nWebhook('whatsapp')}
                            disabled={savingN8n}
                            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm disabled:opacity-50"
                          >
                            {webhookStatus[`n8n_whatsapp`] || (savingN8n ? '...' : 'Sauvegarder')}
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Les données du webhook seront également envoyées à cette URL n8n
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Instagram Webhook */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-md font-medium text-gray-900 flex items-center gap-2">
                        <span>📷</span> Instagram
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">URL du Webhook</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            readOnly
                            value={`${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/instagram`}
                            className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm font-mono"
                          />
                          <button
                            onClick={() => {
                              const url = `${webhookBaseUrl || 'https://your-worker.workers.dev'}/api/webhook/instagram`
                              navigator.clipboard.writeText(url)
                              setWebhookStatus({ ...webhookStatus, instagram: 'Copié !' })
                              setTimeout(() => setWebhookStatus({ ...webhookStatus, instagram: '' }), 2000)
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                          >
                            {webhookStatus.instagram || 'Copier'}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Configurez cette URL dans Meta for Developers → Instagram → Configuration → Webhooks
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          🔗 URL Webhook N8N (optionnel)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={n8nWebhooks.instagram?.url || ''}
                            onChange={(e) => setN8nWebhooks({
                              ...n8nWebhooks,
                              instagram: { ...n8nWebhooks.instagram, url: e.target.value }
                            })}
                            placeholder="https://votre-n8n.com/webhook/instagram"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                          />
                          <label className="flex items-center gap-2 px-3">
                            <input
                              type="checkbox"
                              checked={n8nWebhooks.instagram?.active !== false}
                              onChange={(e) => setN8nWebhooks({
                                ...n8nWebhooks,
                                instagram: { ...n8nWebhooks.instagram, active: e.target.checked }
                              })}
                              className="rounded"
                            />
                            <span className="text-xs text-gray-600">Actif</span>
                          </label>
                          <button
                            onClick={() => saveN8nWebhook('instagram')}
                            disabled={savingN8n}
                            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm disabled:opacity-50"
                          >
                            {webhookStatus[`n8n_instagram`] || (savingN8n ? '...' : 'Sauvegarder')}
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Les données du webhook seront également envoyées à cette URL n8n
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Liste des utilisateurs */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Utilisateurs ({users.length})
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rôle
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organisation
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actif
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Dernière connexion
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.organization_id || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.is_active ? (
                              <span className="text-green-600">✓ Actif</span>
                            ) : (
                              <span className="text-red-600">✗ Inactif</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.last_login
                              ? new Date(user.last_login * 1000).toLocaleDateString('fr-FR')
                              : 'Jamais'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

