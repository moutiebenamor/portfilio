import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Moutie Ben Amor | UI/UX Designer & Automation Developer',
  description: 'UI/UX Designer & n8n Automation Developer. Crafting intuitive experiences and seamless automations.',
  keywords: ['UI/UX Designer', 'n8n Automation', 'Web Developer', 'Portfolio', 'Tunisia'],
  authors: [{ name: 'Moutie Ben Amor' }],
  openGraph: {
    title: 'Moutie Ben Amor | UI/UX Designer & Automation Developer',
    description: 'Crafting intuitive experiences and seamless automations',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}

