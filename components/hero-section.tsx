'use client'

import { Button } from '@/components/ui/button'

interface HeroSectionProps {
  onBookClick: () => void
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 -z-10" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-6 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Votre santé, notre priorité
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
            Bienvenue dans notre cabinet médical moderne. Nous offrons des soins professionnels et attentionnés pour votre bien-être.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg"
              onClick={onBookClick}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8"
            >
              Prendre rendez-vous
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full"
            >
              En savoir plus
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
          <img 
            src="/doctor.jpg" 
            alt="Dr. Cabinet Médical - Médecin professionnel"
            className="relative w-full h-96 md:h-[500px] object-cover rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}
