// @vitest-environment node
import { readFileSync } from 'node:fs'
import { content } from './content'

const readme = readFileSync('README.md', 'utf8')

describe('README (AC22)', () => {
  it('documents the Cloudflare Pages build command and output folder', () => {
    expect(readme).toMatch(/Build command \| `bun run build`/)
    expect(readme).toMatch(/Build output directory \| `dist`/)
  })

  it.each(['## Edit the content', '## Replace the résumé PDF', '## Add a photo', '## Set the analytics token'])(
    'has the section %s',
    (heading) => expect(readme).toContain(heading),
  )

  it('names the content file, the résumé path and the settings it tells the owner to change', () => {
    expect(readme).toContain('src/content.ts')
    expect(readme).toContain('public/tiago-dias-resume.pdf')
    expect(content.resume.pt).toBe('/tiago-dias-resume.pdf')
    expect(readme).toContain('photo:')
    expect(readme).toContain('analyticsToken:')
    expect(Object.keys(content)).toEqual(expect.arrayContaining(['photo', 'analyticsToken', 'resume']))
  })
})
