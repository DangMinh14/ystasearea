import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ExperienceSection from '../ExperienceSection.vue'
import WorkSection from '../WorkSection.vue'
import SkillsSection from '../SkillsSection.vue'
import BackgroundSection from '../BackgroundSection.vue'
import ContactSection from '../ContactSection.vue'
import { profile } from '../../content/profile'

describe('ExperienceSection', () => {
  it('lists every highlight of the current role', () => {
    const wrapper = mount(ExperienceSection)
    expect(wrapper.attributes('id')).toBe('experience')
    expect(wrapper.findAll('.experience__highlight')).toHaveLength(profile.experience[0].highlights.length)
  })
})

describe('WorkSection', () => {
  const wrapper = mount(WorkSection)

  it('renders five selected work cards', () => {
    expect(wrapper.attributes('id')).toBe('work')
    expect(wrapper.findAll('.work-card')).toHaveLength(5)
  })

  it('opens side project links in a new tab', () => {
    const links = wrapper.findAll('.side-project a')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noreferrer')
    }
  })
})

describe('SkillsSection', () => {
  it('renders every skill group', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.attributes('id')).toBe('skills')
    expect(wrapper.findAll('dt').map((dt) => dt.text())).toEqual(profile.skills.map((g) => g.name))
  })
})

describe('BackgroundSection', () => {
  it('shows earlier roles and education', () => {
    const wrapper = mount(BackgroundSection)
    expect(wrapper.attributes('id')).toBe('background')
    expect(wrapper.findAll('.background__role')).toHaveLength(profile.earlier.length)
    expect(wrapper.text()).toContain(profile.education.school)
  })
})

describe('ContactSection', () => {
  const wrapper = mount(ContactSection)

  it('links email, profiles and CV', () => {
    expect(wrapper.attributes('id')).toBe('contact')
    expect(wrapper.find(`a[href="mailto:${profile.email}"]`).exists()).toBe(true)
    for (const link of profile.links) expect(wrapper.find(`a[href="${link.href}"]`).exists()).toBe(true)
    expect(wrapper.find(`a[href="${profile.cv}"]`).exists()).toBe(true)
  })

  it('shows no phone number', () => {
    expect(wrapper.html()).not.toMatch(/tel:|\+84/)
  })
})
