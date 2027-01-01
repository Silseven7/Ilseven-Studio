// Lists what still needs real information before the site goes public.
// Usage: npm run check:launch
import { projects, site } from '../src/config/site.config.ts'

const missing: string[] = []
if (!site.contact.whatsapp) missing.push('contact.whatsapp: the "Continue in WhatsApp" button is hidden')
if (!site.contact.email) missing.push('contact.email: the "Continue in email" button is hidden')
if (!site.contact.phone) missing.push('contact.phone: no phone number is shown (optional)')
if (!Object.values(site.social).some(Boolean)) missing.push('social: no profile links are shown (optional)')
if (!site.url) missing.push('url: set your own domain once you have one')
if (!site.founderPortrait) missing.push('founderPortrait: the About page shows a landscape in its place')
for (const project of projects) {
  if (project.temporaryCover) missing.push(`projects/${project.slug}: cover is a placeholder`)
  if (project.kind === 'project' && !project.caseStudy) missing.push(`projects/${project.slug}: no case study page yet`)
}

if (missing.length === 0) console.log('Everything is filled in. Ready to launch.')
else console.log(`Still to fill in, in src/config/site.config.ts:\n\n${missing.map((line) => `  - ${line}`).join('\n')}\n`)

// Without WhatsApp or email, customers cannot reach the studio at all.
if (!site.contact.whatsapp && !site.contact.email) {
  console.log('Do not launch yet: customers need WhatsApp or email to send an enquiry.')
  process.exitCode = 1
}
