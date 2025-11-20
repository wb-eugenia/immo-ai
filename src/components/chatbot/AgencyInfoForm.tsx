'use client'

import { useState } from 'react'

export interface AgencyInfo {
  agencyName: string
  address: string
  city: string
  postalCode: string
  email: string
  phone: string
  contactPersonName: string
  contactPersonRole: string
  contactPersonEmail: string
  contactPersonPhone: string
  propertyTypes: string[]
  geographicZones: string
  openingHours: string
}

interface AgencyInfoFormProps {
  initialData?: Partial<AgencyInfo>
  onSave: (data: AgencyInfo) => void
  onSkip?: () => void
}

const PROPERTY_TYPES = [
  'Appartements',
  'Maisons',
  'Commerces',
  'Bureaux',
  'Terrains',
  'Locaux commerciaux',
  'Autre',
]

export default function AgencyInfoForm({ initialData, onSave, onSkip }: AgencyInfoFormProps) {
  const [formData, setFormData] = useState<AgencyInfo>({
    agencyName: initialData?.agencyName || '',
    address: initialData?.address || '',
    city: initialData?.city || '',
    postalCode: initialData?.postalCode || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    contactPersonName: initialData?.contactPersonName || '',
    contactPersonRole: initialData?.contactPersonRole || '',
    contactPersonEmail: initialData?.contactPersonEmail || '',
    contactPersonPhone: initialData?.contactPersonPhone || '',
    propertyTypes: initialData?.propertyTypes || [],
    geographicZones: initialData?.geographicZones || '',
    openingHours: initialData?.openingHours || '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handlePropertyTypeToggle = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(type)
        ? prev.propertyTypes.filter((t) => t !== type)
        : [...prev.propertyTypes, type],
    }))
  }

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.agencyName.trim()) {
      newErrors.agencyName = 'Le nom de l\'agence est requis'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSave(formData)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Informations sur votre agence
        </h2>
        <p className="text-gray-600">
          Ces informations permettront à votre assistant IA de donner des réponses plus pertinentes
          et de faciliter la prise de contact avec vos clients.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom de l'agence */}
        <div>
          <label htmlFor="agencyName" className="block text-sm font-medium text-gray-700 mb-1">
            Nom de l'agence <span className="text-red-500">*</span>
          </label>
          <input
            id="agencyName"
            type="text"
            value={formData.agencyName}
            onChange={(e) => setFormData({ ...formData, agencyName: e.target.value })}
            required
            className={`w-full px-4 py-3 border rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.agencyName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ex: Immobilier Dupont"
          />
          {errors.agencyName && (
            <p className="mt-1 text-sm text-red-600">{errors.agencyName}</p>
          )}
        </div>

        {/* Adresse */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
              Adresse
            </label>
            <input
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Rue, numéro"
            />
          </div>
          <div>
            <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
              Code postal
            </label>
            <input
              id="postalCode"
              type="text"
              value={formData.postalCode}
              onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="75001"
            />
          </div>
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
            Ville
          </label>
          <input
            id="city"
            type="text"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paris"
          />
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email de contact <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className={`w-full px-4 py-3 border rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="contact@agence.fr"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone de contact <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className={`w-full px-4 py-3 border rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="01 23 45 67 89"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>
        </div>

        {/* Référent principal */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Référent principal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contactPersonName" className="block text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                id="contactPersonName"
                type="text"
                value={formData.contactPersonName}
                onChange={(e) => setFormData({ ...formData, contactPersonName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label htmlFor="contactPersonRole" className="block text-sm font-medium text-gray-700 mb-1">
                Fonction
              </label>
              <input
                id="contactPersonRole"
                type="text"
                value={formData.contactPersonRole}
                onChange={(e) => setFormData({ ...formData, contactPersonRole: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Directeur commercial"
              />
            </div>
            <div>
              <label htmlFor="contactPersonEmail" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="contactPersonEmail"
                type="email"
                value={formData.contactPersonEmail}
                onChange={(e) => setFormData({ ...formData, contactPersonEmail: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="jean.dupont@agence.fr"
              />
            </div>
            <div>
              <label htmlFor="contactPersonPhone" className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                id="contactPersonPhone"
                type="tel"
                value={formData.contactPersonPhone}
                onChange={(e) => setFormData({ ...formData, contactPersonPhone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="06 12 34 56 78"
              />
            </div>
          </div>
        </div>

        {/* Types de biens */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Types de biens gérés
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PROPERTY_TYPES.map((type) => (
              <label
                key={type}
                className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.propertyTypes.includes(type)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={formData.propertyTypes.includes(type)}
                  onChange={() => handlePropertyTypeToggle(type)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-900">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Zones géographiques */}
        <div>
          <label htmlFor="geographicZones" className="block text-sm font-medium text-gray-700 mb-1">
            Zones géographiques d'intervention
          </label>
          <textarea
            id="geographicZones"
            value={formData.geographicZones}
            onChange={(e) => setFormData({ ...formData, geographicZones: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Paris 1er, 2e, 3e arrondissements, Île-de-France"
          />
          <p className="mt-1 text-xs text-gray-500">
            Indiquez les villes, quartiers ou régions où votre agence intervient
          </p>
        </div>

        {/* Horaires */}
        <div>
          <label htmlFor="openingHours" className="block text-sm font-medium text-gray-700 mb-1">
            Horaires d'ouverture
          </label>
          <textarea
            id="openingHours"
            value={formData.openingHours}
            onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Lundi-Vendredi: 9h-19h, Samedi: 10h-18h"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-6 border-t">
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Passer cette étape
            </button>
          )}
          <button
            type="submit"
            className="ml-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Enregistrer les informations
          </button>
        </div>
      </form>
    </div>
  )
}

