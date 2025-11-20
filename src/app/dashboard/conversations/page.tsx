'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ConversationsPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)

  useEffect(() => {
    fetchConversations()
  }, [])

  const fetchConversations = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/conversations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch conversations')
      }

      const data = await response.json() as any
      setConversations(data)
    } catch (error) {
      console.error('Error fetching conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-900">Chargement...</div>
  }

  const channelIcons: Record<string, string> = {
    telegram: '📱',
    whatsapp: '💬',
    instagram: '📷',
    line: '💚',
    wechat: '💬',
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Conversations</h1>
        <p className="mt-2 text-sm text-gray-600">
          Historique de toutes vos conversations avec les clients
        </p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {conversations.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              Aucune conversation pour le moment
            </li>
          ) : (
            conversations.map((conv) => (
              <li
                key={conv.id}
                className={`px-6 py-4 hover:bg-gray-50 cursor-pointer ${
                  selectedConversation === conv.id ? 'bg-blue-50' : ''
                }`}
                onClick={() => setSelectedConversation(conv.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">
                      {channelIcons[conv.channel_type] || '💬'}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {conv.channel_user_name || 'Utilisateur anonyme'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {conv.channel_type} • {conv.channel_user_phone || conv.channel_user_id}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {conv.last_message_at
                        ? new Date(conv.last_message_at * 1000).toLocaleDateString('fr-FR')
                        : 'Jamais'}
                    </p>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        conv.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {conv.status}
                    </span>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

