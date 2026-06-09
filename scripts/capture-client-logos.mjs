import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'clients')

const targets = [
  { id: 'agricola-afrique', url: 'https://agricolafrique.org' },
  { id: 'gravitus', url: 'https://gravitus.org' },
  { id: 'giia', url: 'https://giia.online' },
  { id: 'woken-bridge', url: 'https://woknenbridge.com', fallback: true },
]

async function findLogoUrl(page) {
  return page.evaluate(() => {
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

    const og = document.querySelector('meta[property="og:image"]')
    if (og?.content) return resolveUrl(og.content)

    return null
  })
}

async function downloadLogo(page, logoUrl, outPath) {
  const response = await page.request.get(logoUrl)
  if (!response.ok()) throw new Error(`Failed to download ${logoUrl}: ${response.status()}`)
  const buffer = await response.body()
  await writeFile(outPath, buffer)
}

async function generateMonogram(page, outPath, initials = 'WB') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#050a12"/>
          <stop offset="100%" style="stop-color:#0c2d50"/>
        </linearGradient>
      </defs>
      <rect width="256" height="256" rx="48" fill="url(#bg)"/>
      <text x="128" y="148" text-anchor="middle" font-family="Arial, sans-serif" font-size="88" font-weight="700" fill="#00bfff">${initials}</text>
    </svg>
  `.trim()

  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`)
  const el = await page.$('svg')
  await el.screenshot({ path: outPath, omitBackground: true })
}

await mkdir(outDir, { recursive: true })

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await chromium.launch({
  headless: true,
  executablePath: chromePath,
})

for (const { id, url, fallback } of targets) {
  const outPath = path.join(outDir, `${id}-logo.png`)

  if (fallback) {
    const page = await browser.newPage({ viewport: { width: 256, height: 256 } })
    await generateMonogram(page, outPath, 'WB')
    await page.close()
    console.log(`Generated monogram for ${id}`)
    continue
  }

  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(2000)

    const logoUrl = await findLogoUrl(page)
    if (!logoUrl) throw new Error(`No logo found on ${url}`)

    await downloadLogo(page, logoUrl, outPath)
    console.log(`Captured ${id} from ${logoUrl}`)
  } catch (error) {
    console.warn(`${id}: ${error.message} — trying header screenshot fallback`)
    const header = await page.$('header img, nav img, [class*="logo"] img')
    if (header) {
      await header.screenshot({ path: outPath })
      console.log(`Screenshot fallback for ${id}`)
    } else {
      throw error
    }
  } finally {
    await page.close()
  }
}

await browser.close()
console.log('Done.')
