import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HeroSection from '../HeroSection.vue'
import { profile } from '../../content/profile'

describe('HeroSection', () => {
  const wrapper = mount(HeroSection)

  it('shows name as the page heading', () => {
    expect(wrapper.get('h1').text()).toBe(profile.name)
  })

  it('links to email and downloadable CV', () => {
    expect(wrapper.get('a[href^="mailto:"]').attributes('href')).toBe(`mailto:${profile.email}`)
    expect(wrapper.get(`a[href="${profile.cv}"]`).attributes('download')).toBeDefined()
  })

  it('has a described photo', () => {
    expect(wrapper.get('img').attributes('alt')).toBeTruthy()
  })
})
