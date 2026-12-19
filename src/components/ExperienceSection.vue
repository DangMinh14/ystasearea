<script setup lang="ts">
import { profile } from '../content/profile'
</script>

<template>
  <section id="experience" class="section" aria-labelledby="experience-title">
    <div class="container">
      <h2 id="experience-title" class="section__title">Experience</h2>
      <article v-for="role in profile.experience" :key="role.company" class="experience">
        <header class="experience__meta">
          <h3 class="experience__company">{{ role.company }}</h3>
          <p class="experience__title">{{ role.title }}</p>
          <p class="experience__period">{{ role.period }}</p>
          <p v-if="role.location" class="experience__location">{{ role.location }}</p>
        </header>
        <div class="experience__body">
          <p v-if="role.summary" class="experience__summary">{{ role.summary }}</p>
          <ul class="experience__highlights">
            <li v-for="item in role.highlights" :key="item" class="experience__highlight">{{ item }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.experience {
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  gap: var(--space-7);
  align-items: start;
}

.experience__meta {
  position: sticky;
  top: calc(var(--nav-height) + var(--space-5));
}

.experience__company {
  font-size: 1.125rem;
  font-weight: 650;
}

.experience__title {
  margin-top: var(--space-1);
  font-weight: 500;
}

.experience__period,
.experience__location {
  color: var(--color-muted);
  font-size: 0.9rem;
}

.experience__period {
  margin-top: var(--space-3);
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.experience__summary {
  max-width: 62ch;
  margin-bottom: var(--space-5);
  font-size: 1.0625rem;
}

.experience__highlights {
  display: grid;
  gap: var(--space-4);
  max-width: 62ch;
}

.experience__highlight {
  position: relative;
  padding-left: var(--space-5);
  color: var(--color-muted);
}

.experience__highlight::before {
  content: '';
  position: absolute;
  top: 0.8em;
  left: 0;
  width: 10px;
  height: 2px;
  background: var(--color-accent);
}

@media (min-width: 1100px) {
  .experience__highlights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4) var(--space-6);
    max-width: none;
  }
}

@media (max-width: 767px) {
  .experience {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
  }

  .experience__meta {
    position: static;
  }
}
</style>
