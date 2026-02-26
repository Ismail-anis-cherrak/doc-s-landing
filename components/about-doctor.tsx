'use client'

import { Award, Users, Clock } from 'lucide-react'

export default function AboutDoctor() {
  const stats = [
    { icon: Clock, label: '10+ ans', description: "d'expérience" },
    { icon: Users, label: '5000+', description: 'consultations' },
    { icon: Award, label: 'Certifié', description: 'et spécialisé' },
  ]

  return (
    <section id="about" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl" />
            <img 
              src="/doctor.jpg" 
              alt="Dr. Jean Dupont - Médecin généraliste"
              className="relative w-full h-96 md:h-[450px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">
                Dr. Jean Dupont
              </h2>
              <p className="text-primary font-semibold text-lg">Médecin généraliste</p>
            </div>

            <p className="text-muted-foreground leading-relaxed text-base">
              Avec plus de 10 années d'expérience en médecine générale, le Dr. Jean Dupont s'engage à fournir des soins de qualité supérieure à chaque patient. Son approche holistique et attentive garantit une prise en charge complète de votre santé.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              Diplômé de la faculté de médecine avec des spécialisations en médecine préventive et gestion des maladies chroniques, le Dr. Dupont crée un environnement accueillant où patients et médecin collaborent pour atteindre les meilleurs résultats de santé.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-white p-4 rounded-2xl text-center shadow-sm border border-border">
                    <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="font-bold text-foreground text-lg">{stat.label}</p>
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
