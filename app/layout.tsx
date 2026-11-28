import type { ReactNode } from 'react'

export const metadata = {
  title: 'AI bot for iMessage group chats',
  description: 'Put your product in iMessage group chats with Keiki.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: '64px auto', maxWidth: 560, padding: '0 24px', lineHeight: 1.5 }}>
        {children}
      </body>
    </html>
  )
}
