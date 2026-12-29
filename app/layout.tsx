import './globals.css'
import type { Metadata } from 'next'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/hooks/use-language'
import { Toaster } from '@/components/ui/sonner'

export const metadata: Metadata = {
  title: 'DevNuxCode - IA Partner y soluciones informáticas a medida',
  description: 'Software a medida, ModulApp Studio y ModulApp Marketplace.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}