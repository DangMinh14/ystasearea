<script setup lang="ts">
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteNav />
  <main id="main">
    <HeroSection />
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
