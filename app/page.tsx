'use client'

import { useState } from 'react'
import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import AboutDoctor from '@/components/about-doctor'
import HoursLocation from '@/components/hours-location'
import AppointmentForm from '@/components/appointment-form'
import Footer from '@/components/footer'

export default function Home() {
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection onBookClick={() => document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' })} />
      <AboutDoctor />
      <HoursLocation />
      <AppointmentForm 
        onSuccess={() => setAppointmentConfirmed(true)}
      />
      {appointmentConfirmed && (
        <div className="bg-accent/10 border-l-4 border-accent px-6 py-4 mb-6 rounded">
          <p className="text-accent-foreground font-semibold">✓ Votre rendez-vous a bien été réservé!</p>
        </div>
      )}
      <Footer />
    </main>
  )
}
