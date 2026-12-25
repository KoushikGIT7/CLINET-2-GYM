import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Barlow } from 'next/font/google'
import './globals.css'

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' })
const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Fit Garage | Gym in Bresthwarpet, Raichur',
  description:
    'The Fit Garage is a strength-focused gym above FirstCry in Bresthwarpet, Raichur. Rated 4.9 on Google. Book a free trial session or enquire about membership.',
  keywords: ['gym in Raichur', 'The Fit Garage', 'fitness Raichur', 'personal training Raichur', 'Bresthwarpet gym'],
  openGraph: {
    title: 'The Fit Garage — Raichur',
    description: 'Strength-focused gym in Bresthwarpet, Raichur. Book a free trial.',
    images: ['/images/hero.jpg'],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0b0c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-background ${anton.variable} ${barlow.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('fg-intro-seen'))document.documentElement.classList.add('intro-done','intro-skip')}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.splash{display:none}.hero-line>span,.hero-fade,.kb-slide,.tagline{animation-play-state:running!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
