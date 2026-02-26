'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/dr-smith-logo.svg"
              alt="Logo Dr Smith"
              width={40}
              height={40}
              className="rounded-lg"
              priority
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-serif font-bold text-foreground">Dr Smith</h1>
              <p className="text-xs text-muted-foreground">Cabinet médical</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection('home')} className="cursor-pointer text-foreground hover:text-primary transition-colors">
              Accueil
            </button>
            <button onClick={() => scrollToSection('about')} className="cursor-pointer text-foreground hover:text-primary transition-colors">
              À propos
            </button>
            <button onClick={() => scrollToSection('hours')} className="cursor-pointer text-foreground hover:text-primary transition-colors">
              Horaires
            </button>
            <Button
              onClick={() => scrollToSection('appointment-form')}
              className="bg-primary hover:bg-primary/90 text-white cursor-pointer rounded-full px-6"
            >
              Prendre rendez-vous
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('home')} className="cursor-pointer text-foreground hover:text-primary transition-colors text-left">
              Accueil
            </button>
            <button onClick={() => scrollToSection('about')} className="cursor-pointer text-foreground hover:text-primary transition-colors text-left">
              À propos
            </button>
            <button onClick={() => scrollToSection('hours')} className="cursor-pointer text-foreground hover:text-primary transition-colors text-left">
              Horaires
            </button>
            <Button
              onClick={() => scrollToSection('appointment-form')}
              className="bg-primary hover:bg-primary/90 text-white w-full rounded-full"
            >
              Prendre rendez-vous
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
