'use client'

import './globals.css'
import { useEffect } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    import('../lib/lenis').then(({ setupSmoothScroll }) => {
      setupSmoothScroll()
    })
  }, [])

  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden overflow-y-scroll">
        {children}
      </body>
    </html>
  )
}
