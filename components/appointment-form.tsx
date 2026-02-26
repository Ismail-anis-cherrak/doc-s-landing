'use client'

import { FormEvent, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface AppointmentFormProps {
  onSuccess: () => void
}

export default function AppointmentForm({ onSuccess }: AppointmentFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    personType: 'alone',
    peopleCount: '1',
    description: '',
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone || !formData.date) {
      alert('Veuillez remplir tous les champs requis.')
      setLoading(false)
      return
    }

    if (formData.personType === 'not-alone') {
      const peopleCount = Number(formData.peopleCount)
      if (!Number.isInteger(peopleCount) || peopleCount < 2) {
        alert('Veuillez indiquer un nombre de personnes valide (minimum 2).')
        setLoading(false)
        return
      }
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('Veuillez entrer une adresse email valide.')
      setLoading(false)
      return
    }

    // Validate phone
    const phoneRegex = /^[0-9\s\-\+\(\)]{8,}$/
    if (!phoneRegex.test(formData.phone)) {
      alert('Veuillez entrer un numéro de téléphone valide.')
      setLoading(false)
      return
    }

    // Simulate form submission
    setTimeout(() => {
      setLoading(false)
      onSuccess()
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        date: '',
        personType: 'alone',
        peopleCount: '1',
        description: '',
      })
    }, 500)
  }

  return (
    <section id="appointment-form" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Réserver un rendez-vous
          </h2>
          <p className="text-lg text-muted-foreground">
            Remplissez le formulaire ci-dessous pour prendre rendez-vous avec le Dr. Dupont.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-sm border border-border space-y-6">
          {/* Row 1: Name and Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-foreground font-semibold">
                Nom complet *
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Jean Martin"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
                className="rounded-xl border-border h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-semibold">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="jean@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="rounded-xl border-border h-11"
              />
            </div>
          </div>

          {/* Row 2: Phone and Date */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground font-semibold">
                Numéro de téléphone *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+33 6 12 34 56 78"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="rounded-xl border-border h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-foreground font-semibold">
                Date préférée *
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="rounded-xl border-border h-11"
              />
            </div>
          </div>

          {/* Row 3: Person Type and Group Size */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="personType" className="text-foreground font-semibold">
                Vous venez *
              </Label>
              <select
                id="personType"
                value={formData.personType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personType: e.target.value,
                    peopleCount: e.target.value === 'alone' ? '1' : '2',
                  })
                }
                className="w-full rounded-xl border border-border px-3 py-2 h-11 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="alone">Seul(e)</option>
                <option value="not-alone">Pas seul(e)</option>
              </select>
            </div>

            {formData.personType === 'not-alone' && (
              <div className="space-y-2">
                <Label htmlFor="peopleCount" className="text-foreground font-semibold">
                  Nombre de personnes *
                </Label>
                <Input
                  id="peopleCount"
                  type="number"
                  min={2}
                  step={1}
                  value={formData.peopleCount}
                  onChange={(e) => setFormData({ ...formData, peopleCount: e.target.value })}
                  required
                  className="rounded-xl border-border h-11"
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground font-semibold">
              Description (facultatif)
            </Label>
            <Textarea
              id="description"
              placeholder="Décrivez brièvement votre situation ou vos préoccupations médicales..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="rounded-xl border-border min-h-32 resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Maximum 500 caractères.
            </p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-3 font-semibold text-lg transition-all"
          >
            {loading ? 'En cours...' : 'Réserver un rendez-vous'}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Nous confirmerons votre rendez-vous par email dans les 24 heures.
          </p>
        </form>
      </div>
    </section>
  )
}
