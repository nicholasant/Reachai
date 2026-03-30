import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reach.ai — Cold emails that actually get replies',
  description: 'Hyper-personalized cold emails powered by AI. Paste prospect context, get a reply-worthy email in 10 seconds.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
