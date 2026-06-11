import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'clients')

// Keep in sync with src/data/clients.ts
const targets = [
  {
    id: 'agricola-afrique',
    url: 'https://agricolafrique.org',
    initial: 'A',
    monogramColor: '#1a4d2e',
  },
  {
    id: 'gravitus',
    url: 'https://gravitus.org',
    initial: 'G',
    monogramColor: '#0c2d50',
  },
  {
    id: 'giia',
    url: 'https://giia.online',
    initial: 'G',
    monogramColor: '#c8102e',
  },
  {
    id: 'woken-bridge',
    url: 'https://woknenbridge.com',
    initial: 'W',
    monogramColor: '#2d1b4e',
  },
]

function isImageBuffer(buffer) {
  if (!buffer || buffer.length < 12) return false
  const h = buffer.toString('hex', 0, 12)
  if (h.startsWith('89504e47')) return true
  if (h.startsWith('ffd8ff')) return true
  if (buffer.toString('ascii', 0, 3) === 'GIF') return true
  if (h.startsWith('52494646')) return true
  if (buffer[0] === 0 && buffer[1] === 0 && buffer[2] === 1 && buffer[3] === 0) return true
  return false
}

async function findLogoUrl(page, baseUrl) {
  const fromPage = await page.evaluate(() => {
    const resolveUrl = (href) => {
      if (!href) return null
      try {
        return new URL(href, window.location.href).href
      } catch {
        return null
      }
    }

    const apple = document.querySelector('link[rel="apple-touch-icon"]')
    if (apple?.href) return resolveUrl(apple.href)

    const icons = [...document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]')]
    const sized = icons
      .map((el) => {
        const sizes = el.getAttribute('sizes')?.split('x')?.[0]
        return { href: resolveUrl(el.href), size: sizes ? Number(sizes) : 0 }
      })
      .filter((item) => item.href)
      .sort((a, b) => b.size - a.size)
    if (sized[0]?.href) return sized[0].href

    const headerImg = document.querySelector(
      'header img, nav img, [class*="logo"] img, a[class*="logo"] img, .navbar-brand img',
    )
    if (headerImg?.src) return resolveUrl(headerImg.src)

    return null
  })

  if (fromPage) return fromPage

  try {
    return new URL('/favicon.ico', baseUrl).href
  } catch {
    return null
  }
}

async function downloadLogo(request, logoUrl, outPath) {
  const response = await request.get(logoUrl, { timeout: 15000 })
  if (!response.ok()) throw new Error(`Failed to download ${logoUrl}: ${response.status()}`)
  const contentType = response.headers()['content-type'] || ''
  if (contentType.includes('text/html')) throw new Error('HTML response')
  const buffer = await response.body()
  if (!isImageBuffer(buffer)) throw new Error('Not an image')
  await writeFile(outPath, buffer)
}

async function generateMonogram(page, outPath, initial, monogramColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#050a12"/>
          <stop offset="100%" style="stop-color:${monogramColor}"/>
        </linearGradient>
      </defs>
      <circle cx="128" cy="128" r="120" fill="url(#bg)"/>
      <text x="128" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="120" font-weight="700" fill="#00bfff">${initial}</text>
    </svg>
  `.trim()

  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`)
  const el = await page.$('svg')
  await el.screenshot({ path: outPath, omitBackground: true })
}

await mkdir(outDir, { recursive: true })

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const launchOptions = { headless: true }
try {
  const { access } = await import('node:fs/promises')
  await access(chromePath)
  launchOptions.executablePath = chromePath
} catch {
  // Use Playwright bundled Chromium
}

const browser = await chromium.launch(launchOptions)

for (const { id, url, initial, monogramColor } of targets) {
  const outPath = path.join(outDir, `${id}-logo.png`)
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await page.waitForTimeout(2000)

    const logoUrl = await findLogoUrl(page, url)
    if (!logoUrl) throw new Error(`No logo found on ${url}`)

    await downloadLogo(page.request, logoUrl, outPath)
    console.log(`Captured ${id} from ${logoUrl}`)
  } catch (error) {
    console.warn(`${id}: ${error.message}, trying header screenshot fallback`)

    try {
      const header = await page.$('header img, nav img, [class*="logo"] img')
      if (header) {
        await header.screenshot({ path: outPath })
        console.log(`Screenshot fallback for ${id}`)
        continue
      }
    } catch {
      // fall through to monogram
    }

    const monoPage = await browser.newPage({ viewport: { width: 256, height: 256 } })
    await generateMonogram(monoPage, outPath, initial, monogramColor)
    await monoPage.close()
    console.log(`Generated monogram for ${id} (${initial})`)
  } finally {
    await page.close()
  }
}

await browser.close()
console.log('Done.')
