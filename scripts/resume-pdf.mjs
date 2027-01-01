// Makes public/assets/JH-Probas-Resume.pdf from the Resume page, using Chrome and the print styles in src/styles.css.
// Run the site first, then: node scripts/resume-pdf.mjs [address, if not http://localhost:5176/]
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const site = process.argv[2] ?? 'http://localhost:5176/'
const file = fileURLToPath(new URL('../public/assets/JH-Probas-Resume.pdf', import.meta.url))

execFileSync(chrome, ['--headless=new', '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${file}`, `${site}#resume`], { stdio: 'ignore' })
console.log(`Saved ${file}`)
