import type { Metadata, Viewport } from 'next'
import { Archivo, Inter, Instrument_Sans, Poppins } from 'next/font/google'
import { COMPANY, HOME_DESCRIPTION, HOME_TITLE, siteOrigin } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
// Landing page: wide Archivo for headlines, Instrument Sans for text.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' })
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const origin = siteOrigin()

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: HOME_TITLE,
    template: '%s · Kritly',
  },
  description: HOME_DESCRIPTION,
  keywords: [
    'Kritly',
    'AI customer support',
    'WhatsApp commerce',
    'Instagram DM sales',
    'conversational commerce',
    'AI sales agent',
    'shared inbox',
    'chat checkout',
  ],
  authors: [{ name: COMPANY.legalName }],
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    locale: 'en_US',
    siteName: 'Kritly',
    url: origin,
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/images/apple-touch-icon.png',
  },
  manifest: '/images/site.webmanifest',
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0B0716',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} ${archivo.variable} ${instrument.variable}`}>
      <body className="font-sans">
        {/* Apply a saved light/dark choice before first paint (homepage theme toggle). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('kritly-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${origin}/#organization`,
                  name: COMPANY.legalName,
                  url: origin,
                  logo: `${origin}/images/logo.png`,
                  email: COMPANY.email,
                  telephone: COMPANY.phone,
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: '8 The Green',
                    addressLocality: 'Dover',
                    addressRegion: 'DE',
                    postalCode: '19901',
                    addressCountry: 'US',
                  },
                  sameAs: [COMPANY.linkedin],
                },
                {
                  '@type': 'WebSite',
                  '@id': `${origin}/#website`,
                  name: 'Kritly',
                  url: origin,
                  description: HOME_DESCRIPTION,
                  inLanguage: 'en',
                  publisher: { '@id': `${origin}/#organization` },
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
