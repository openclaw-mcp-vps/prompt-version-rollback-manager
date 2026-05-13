import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptVault — Git-like versioning for AI prompts',
  description: 'Version control system for AI prompts with performance tracking, A/B testing, and instant rollbacks. Built for AI product teams and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e4c8e39e-3a0b-4417-81c6-ef84a5ba81ed"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
