import { ImageResponse } from 'next/og'

export const ogAlt = 'Kritly — Your DMs sell, even while you sleep'
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

/** Social card shared by Open Graph and Twitter. */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#170B2E',
          padding: '68px 76px',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 36, fontWeight: 700, letterSpacing: -0.5 }}>kritly</div>
          <div
            style={{
              display: 'flex',
              background: '#FFC30D',
              color: '#170B2E',
              fontSize: 22,
              fontWeight: 700,
              padding: '10px 18px',
              borderRadius: 8,
            }}
          >
            Early access
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 600, color: '#FFC30D' }}>
            For people who sell in their DMs
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 18,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            <div style={{ display: 'flex' }}>Your DMs sell,</div>
            <div style={{ display: 'flex', color: '#FFC30D' }}>even while you sleep.</div>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: 'rgba(255,255,255,0.78)' }}>
          WhatsApp · Instagram · Web chat
        </div>
      </div>
    ),
    { ...ogSize },
  )
}
