import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'products')

const targets = [
  { id: 'certifyr', url: 'https://certifyr.online/' },
  { id: 'certumgrc', url: 'https://certumgrc.com' },
  { id: 'getbizbooks', url: 'https://getbizbooks.app' },
  { id: 'lynq', url: 'https://lynq.app' },
]

await mkdir(outDir, { recursive: true })

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await chromium.launch({
  headless: true,
  executablePath: chromePath,
})

for (const { id, url } of targets) {
  const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await desktopPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await desktopPage.waitForTimeout(2000)
  await desktopPage.screenshot({
    path: path.join(outDir, `${id}-desktop.png`),
    fullPage: false,
  })
  await desktopPage.close()

  const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  await mobilePage.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await mobilePage.waitForTimeout(2000)
  await mobilePage.screenshot({
    path: path.join(outDir, `${id}-mobile.png`),
    fullPage: false,
  })
  await mobilePage.close()

  console.log(`Captured ${id}`)
}

await browser.close()
console.log('Done.')
