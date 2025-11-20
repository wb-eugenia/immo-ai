'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LeadsPage() {
  const router = useRouter()
  const [leads, setLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<string>('')

  useEffect(() => {
    fetchLeads()
  }, [statusFilter])

  const fetchLeads = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/leads`)
      if (statusFilter) {
        url.searchParams.set('status', statusFilter)
      }

      const response = await fetch(url.toString(), {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch leads')
      }

      const data = await response.json() as any
      setLeads(data)
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: leadId, status: newStatus }),
      })

      if (!response.ok) {
        throw new Error('Failed to update lead')
      }

      fetchLeads()
    } catch (error) {
      console.error('Error updating lead:', error)
      alert('Erreur lors de la mise à jour')
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-900">Chargement...</div>
  }

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    contacted: 'bg-yellow-100 text-yellow-800',
    qualified: 'bg-green-100 text-green-800',
    converted: 'bg-purple-100 text-purple-800',
    lost: 'bg-red-100 text-red-800',
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
          <p className="mt-2 text-sm text-gray-600">
            Gérez vos prospects et contacts
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Tous les statuts</option>
          <option value="new">Nouveau</option>
          <option value="contacted">Contacté</option>
          <option value="qualified">Qualifié</option>
          <option value="converted">Converti</option>
          <option value="lost">Perdu</option>
        </select>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {leads.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              Aucun lead pour le moment
            </li>
          ) : (
            leads.map((lead) => (
              <li key={lead.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h3 className="text-sm font-medium text-gray-900">
                        {lead.name || 'Sans nom'}
                      </h3>
                      <span
                        className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          statusColors[lead.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      {lead.email && <span>📧 {lead.email}</span>}
                      {lead.phone && <span className="ml-4">📞 {lead.phone}</span>}
                      {lead.source_channel && (
                        <span className="ml-4">📱 {lead.source_channel}</span>
                      )}
                    </div>
                    {lead.metadata && (
                      <div className="mt-2 text-xs text-gray-400">
                        {JSON.parse(lead.metadata).budget && (
                          <span>Budget: {JSON.parse(lead.metadata).budget}€</span>
                        )}
                        {JSON.parse(lead.metadata).location && (
                          <span className="ml-4">
                            Localisation: {JSON.parse(lead.metadata).location}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="ml-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                      className={`text-sm px-3 py-1 border rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 ${
                        statusColors[lead.status] || ''
                      }`}
                    >
                      <option value="new">Nouveau</option>
                      <option value="contacted">Contacté</option>
                      <option value="qualified">Qualifié</option>
                      <option value="converted">Converti</option>
                      <option value="lost">Perdu</option>
                    </select>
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

