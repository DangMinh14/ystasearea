<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { profile } from '../content/profile'

const items = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact' },
]

const active = ref('')
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id === 'top' ? '' : entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const id of ['top', ...items.map((item) => item.id)]) {
    const section = document.getElementById(id)
    if (section) observer.observe(section)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="site-nav" aria-label="Sections">
    <div class="site-nav__inner container">
      <a class="site-nav__brand" href="#top">{{ profile.name }}</a>
      <ul class="site-nav__list">
        <li v-for="item in items" :key="item.id">
          <a
            class="site-nav__link"
            :class="{ 'site-nav__link--active': active === item.id }"
            :href="`#${item.id}`"
            :aria-current="active === item.id ? 'true' : undefined"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--color-line);
  background: color-mix(in srgb, var(--color-page) 92%, transparent);
  backdrop-filter: blur(8px);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  height: var(--nav-height);
}

.site-nav__brand {
  flex-shrink: 0;
  font-weight: 650;
  letter-spacing: -0.01em;
  text-decoration: none;
}

.site-nav__list {
  display: flex;
  gap: var(--space-1);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.site-nav__list::-webkit-scrollbar {
  display: none;
}

.site-nav__link {
  display: block;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-button);
  color: var(--color-muted);
  font-size: 0.92rem;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--duration), background-color var(--duration);
}

@media (hover: hover) {
  .site-nav__link:hover {
    color: var(--color-ink);
  }
}

.site-nav__link--active {
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

@media (max-width: 639px) {
  .site-nav__brand {
    display: none;
  }

  .site-nav__inner {
    justify-content: flex-start;
    padding-inline: var(--space-2);
  }

  .site-nav__list {
    gap: 0;
  }

  .site-nav__link {
    padding-inline: 7px;
    font-size: 0.875rem;
  }
}

@media (max-width: 359px) {
  .site-nav__list {
    mask-image: linear-gradient(to right, #000 calc(100% - 24px), transparent);
  }
}
</style>
