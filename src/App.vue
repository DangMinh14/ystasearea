<script setup lang="ts">
import { onMounted } from 'vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import WorkSection from './components/WorkSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import BackgroundSection from './components/BackgroundSection.vue'
import ContactSection from './components/ContactSection.vue'

onMounted(() => {
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' })
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteNav />
  <main id="main">
    <HeroSection />
    <ExperienceSection />
    <WorkSection />
    <SkillsSection />
    <BackgroundSection />
    <ContactSection />
  </main>
</template>

<style>
.skip-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: 20;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-button);
  background: var(--color-ink);
  color: #ffffff;
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}
</style>
