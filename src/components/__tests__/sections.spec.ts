import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ExperienceSection from '../ExperienceSection.vue'
import WorkSection from '../WorkSection.vue'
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
