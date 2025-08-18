import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Restricted Area - Omega Real Estate',
  description: 'Super Admin Access Portal',
  robots: {
    index: false,
    follow: false,
  },
}

export default function SecureAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
