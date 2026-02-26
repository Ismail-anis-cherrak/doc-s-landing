'use client'

import { MapPin, Clock, Phone } from 'lucide-react'

export default function HoursLocation() {
  const hours = [
    { day: 'Lundi', time: '9h00 - 17h00' },
    { day: 'Mardi', time: '9h00 - 12h00' },
    { day: 'Mercredi', time: '9h00 - 17h00' },
    { day: 'Jeudi', time: '9h00 - 17h00' },
    { day: 'Vendredi', time: '9h00 - 12h00' },
    { day: 'Samedi', time: 'Fermé' },
    { day: 'Dimanche', time: 'Fermé' },
  ]

  return (
    <section id="hours" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-center mb-12">
          Horaires & Localisation
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Hours */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-serif font-bold text-foreground">Horaires d'ouverture</h3>
            </div>

            <div className="space-y-3">
              {hours.map((item, index) => (
                <div key={index} className="flex justify-between items-center pb-3 border-b border-border last:border-b-0">
                  <span className="font-medium text-foreground">{item.day}</span>
                  <span className={`${item.time === 'Fermé' ? 'text-muted-foreground' : 'text-primary font-semibold'}`}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-secondary/30 rounded-2xl">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> Les urgences hors horaires doivent contacter le service d'urgences local.
              </p>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="flex flex-col gap-6">
            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-serif font-bold text-foreground">Localisation</h3>
              </div>

              <div className="w-full h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center mb-4">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground">Google Maps - Intégration disponible</p>
                </div>
              </div>

              <p className="font-semibold text-foreground mb-2">123 Avenue de la Santé</p>
              <p className="text-muted-foreground mb-4">75000 Paris, France</p>
              
              <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Téléphone</p>
                  <p className="font-semibold text-foreground">+33 (1) 23 45 67 89</p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 border border-primary/20">
              <h3 className="text-xl font-serif font-bold text-foreground mb-4">Questions?</h3>
              <p className="text-muted-foreground mb-4">Nous répondons à vos questions du lundi au vendredi.</p>
              <a href="mailto:contact@cabinet.fr" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                contact@cabinet.fr
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
