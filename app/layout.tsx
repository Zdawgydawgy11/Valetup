import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ValetUp - On-Demand Valet Parking',
  description: 'Connect with professional valet drivers for convenient, on-demand parking services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
