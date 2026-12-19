<script setup lang="ts">
import { profile } from '../content/profile'
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="container">
      <h2 id="skills-title" class="section__title">Skills</h2>
      <dl class="skills">
        <div v-for="group in profile.skills" :key="group.name" class="skills__group">
          <dt class="skills__name">{{ group.name }}</dt>
          <dd>
            <ul class="tag-list">
              <li v-for="item in group.items" :key="item" class="tag skills__item">{{ item }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5) var(--space-7);
}

.skills__group {
  display: grid;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  gap: var(--space-4);
  align-items: baseline;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-line);
}

.skills__name {
  font-weight: 600;
}

.skills__item {
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 0.875rem;
}

@media (max-width: 767px) {
  .skills {
    grid-template-columns: minmax(0, 1fr);
  }

  .skills__group {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-2);
  }
}
</style>
