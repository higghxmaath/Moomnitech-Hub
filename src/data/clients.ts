export const clients = [
  {
    id: 'agricola-afrique',
    name: 'Agricola Afrique',
    domain: 'agricolafrique.org',
    href: 'https://agricolafrique.org',
    logo: '/clients/agricola-afrique-logo.png',
    initial: 'A',
    monogramColor: '#1a4d2e',
  },
  {
    id: 'gravitus',
    name: 'Gravitus',
    domain: 'gravitus.org',
    href: 'https://gravitus.org',
    logo: '/clients/gravitus-logo.png',
    initial: 'G',
    monogramColor: '#0c2d50',
  },
  {
    id: 'giia',
    name: 'GIIA',
    domain: 'giia.online',
    href: 'https://giia.online',
    logo: '/clients/giia-logo.png',
    initial: 'G',
    monogramColor: '#c8102e',
  },
  {
    id: 'woken-bridge',
    name: 'Woken Bridge',
    domain: 'woknenbridge.com',
    href: 'https://woknenbridge.com',
    logo: '/clients/woken-bridge-logo.png',
    initial: 'W',
    monogramColor: '#2d1b4e',
  },
] as const

export type Client = (typeof clients)[number]
