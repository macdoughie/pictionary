import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Pictionary - Enkel ordgenerator',
  description: 'Snabb pictionary-ordgenerator för IRL-spel'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>
        <main className="container">
          <div className="header">
            <h1 className="title">Pictionary — Ordgenerator</h1>
            <p className="muted">Klicka "Nytt ord" för att få ett slumpat svenskt ord.</p>
          </div>
          {children}
        </main>
      </body>
    </html>
  )
}
