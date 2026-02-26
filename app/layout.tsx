import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dr. Smith - Cabinet Médical',
  description:
    'Cabinet médical moderne offrant des soins de santé professionnels. Prenez rendez-vous en ligne avec un médecin expérimenté.',
  icons: {
    icon: [
      {
        url: '/dr-smith-logo.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/dr-smith-logo.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
