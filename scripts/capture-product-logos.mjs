import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'products')

const targets = [
  {
    id: 'certumgrc',
    url: 'https://certumgrc.com',
    selectors: ['nav a.group > div:first-child', 'nav a.group div.w-8'],
  },
  {
    id: 'getbizbooks',
    url: 'https://getbizbooks.app',
    selectors: ['nav a[href="/index"] div.w-9', 'nav a.flex.items-center div.rounded-xl'],
  },
  {
    id: 'certifyr',
    url: 'https://certifyr.online/',
    selectors: ['.nav-logo', 'a.nav-brand .nav-logo'],
  },
  {
    id: 'lynq',
    url: 'https://lynq.app',
    selectors: ['header img', 'nav img', '[class*="logo"] img', 'a[class*="brand"] img'],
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

    const headerImg = document.querySelector('header img, nav img, [class*="logo"] img')
    if (headerImg?.src) return resolveUrl(headerImg.src)

    return null
  })
}

async function downloadLogo(request, logoUrl, outPath) {
  const response = await request.get(logoUrl, { timeout: 15000 })
  if (!response.ok()) throw new Error(`HTTP ${response.status()}`)
  const contentType = response.headers()['content-type'] || ''
  if (contentType.includes('text/html')) throw new Error('HTML response')
  const buffer = await response.body()
  if (!isImageBuffer(buffer)) throw new Error('Not an image')
  await writeFile(outPath, buffer)
  return logoUrl
}

async function tryDownloadCandidates(request, candidates, outPath) {
  for (const logoUrl of candidates) {
    if (!logoUrl) continue
    try {
      return await downloadLogo(request, logoUrl, outPath)
    } catch {
      // try next
    }
  }
  return null
}

async function screenshotLogoElement(page, selectors, outPath) {
  for (const selector of selectors) {
    const el = await page.$(selector)
    if (!el) continue
    try {
      await el.screenshot({ path: outPath, omitBackground: true })
      return selector
    } catch {
      // try next selector
    }
  }
  return null
}

function buildCandidates(url, pageLogoUrl) {
  const origin = new URL(url).origin
  const domain = new URL(url).hostname

  return [
    pageLogoUrl,
    `${origin}/favicon.ico`,
    `${origin}/favicon.png`,
    `${origin}/apple-touch-icon.png`,
    `${origin}/assets/apple-touch-icon.png`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ]
}

await mkdir(outDir, { recursive: true })

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await chromium.launch({
  headless: true,
  executablePath: chromePath,
})
const context = await browser.newContext({ deviceScaleFactor: 2 })
const request = context.request

for (const { id, url, selectors } of targets) {
  const outPath = path.join(outDir, `${id}-logo.png`)
  let captured = false
  let pageLogoUrl = null

  const page = await context.newPage({ viewport: { width: 1280, height: 800 } })
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 })
    await page.waitForTimeout(3000)
    pageLogoUrl = await findLogoUrl(page)

    const shotFrom = await screenshotLogoElement(page, selectors, outPath)
    if (shotFrom) {
      console.log(`Captured ${id} via element screenshot (${shotFrom})`)
      captured = true
    }
  } catch (error) {
    console.warn(`${id}: page load — ${error.message}`)
  } finally {
    await page.close()
  }

  if (!captured) {
    const downloadedFrom = await tryDownloadCandidates(
      request,
      buildCandidates(url, pageLogoUrl),
      outPath,
    )
    if (downloadedFrom) {
      console.log(`Captured ${id} from ${downloadedFrom}`)
      captured = true
    }
  }

  if (!captured) {
    throw new Error(`Failed to capture logo for ${id}`)
  }
}

await context.close()
await browser.close()
console.log('Done.')
