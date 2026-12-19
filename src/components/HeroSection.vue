<script setup lang="ts">
import { profile } from '../content/profile'
import heroImage from '../assets/images/hero.jpg'
</script>

<template>
  <section id="top" class="hero" aria-label="Introduction">
    <div class="hero__inner container">
      <div class="hero__text">
        <p class="hero__meta">
          <span class="hero__availability">{{ profile.availability }}</span>
          <span>{{ profile.years }}</span>
        </p>
        <h1 class="hero__name">{{ profile.name }}</h1>
        <p class="hero__lead">
          <strong class="hero__role">{{ profile.role }}</strong> in {{ profile.location }}. {{ profile.summary }}
        </p>
        <div class="hero__actions">
          <a class="button button--primary" :href="`mailto:${profile.email}`">Email me</a>
          <a class="button button--secondary" :href="profile.cv" download>Download CV</a>
          <span class="hero__links">
            <a
              v-for="link in profile.links"
              :key="link.href"
              class="text-link"
              :href="link.href"
              target="_blank"
              rel="noreferrer"
            >
              {{ link.label }}
            </a>
          </span>
        </div>
      </div>
      <img
        class="hero__photo"
        :src="heroImage"
        :alt="`Portrait of ${profile.name}`"
        width="800"
        height="1000"
        fetchpriority="high"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  background:
    radial-gradient(50% 70% at 88% 30%, color-mix(in srgb, var(--color-accent) 9%, transparent), transparent),
    linear-gradient(var(--color-band), var(--color-page));
}

.hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--space-8);
  padding-block: var(--space-8);
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin-bottom: var(--space-4);
  color: var(--color-muted);
  font-size: 0.9rem;
}

.hero__availability {
  color: var(--color-accent-strong);
  font-weight: 600;
}

.hero__name {
  font-size: clamp(2.5rem, 6vw, 3.75rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.hero__lead {
  max-width: 34rem;
  margin-top: var(--space-4);
  color: var(--color-muted);
  font-size: 1.125rem;
  line-height: 1.55;
}

.hero__role {
  color: var(--color-ink);
  font-weight: 600;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.hero__links {
  display: inline-flex;
  gap: var(--space-5);
  margin-inline: var(--space-2);
}

.hero__photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  max-height: calc(100dvh - var(--nav-height) - 2 * var(--space-7));
  border: 1px solid var(--color-line);
  border-radius: var(--radius-card);
  object-fit: cover;
  object-position: 50% 30%;
  background: var(--color-line);
}

@media (max-width: 767px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
    padding-block: var(--space-6) var(--space-7);
  }

  .hero__photo {
    order: -1;
    width: 160px;
    max-height: none;
  }
}
</style>
