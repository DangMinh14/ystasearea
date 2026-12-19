import { describe, expect, it } from 'vitest'
import { profile } from '../profile'

const strings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(strings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

describe('profile content', () => {
  it('has no em or en dashes in copy', () => {
    expect(strings(profile).filter((s) => /[—–]/.test(s))).toEqual([])
  })

  it('uses current contact details', () => {
    expect(profile.email).toBe('minhdangwork1409@gmail.com')
    const hrefs = profile.links.map((l) => l.href)
    expect(hrefs).toContain('https://www.linkedin.com/in/dangminhnguyen1409/')
    expect(hrefs).toContain('https://github.com/DangMinh14')
  })

  it('has no phone number', () => {
    expect(strings(profile).filter((s) => /\+84|\d{3}\s?\d{3}\s?\d{3}/.test(s))).toEqual([])
  })

  it('lists five selected work items', () => {
    expect(profile.selectedWork).toHaveLength(5)
  })

  it('keeps unverified tools out of skills', () => {
    const skills = profile.skills.flatMap((g) => g.items)
    for (const banned of ['Docker', 'Next.js', 'PostgreSQL']) expect(skills).not.toContain(banned)
  })
})
