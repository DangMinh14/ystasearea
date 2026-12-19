<script setup lang="ts">
import { profile } from '../content/profile'
</script>

<template>
  <section id="work" class="section section--tinted" aria-labelledby="work-title">
    <div class="container">
      <h2 id="work-title" class="section__title">Selected work</h2>
      <div class="work">
        <article
          v-for="(item, index) in profile.selectedWork"
          :key="item.title"
          class="work-card"
          :class="{ 'work-card--featured': index === 0 }"
        >
          <header class="work-card__header">
            <h3 class="work-card__title">{{ item.title }}</h3>
            <p class="work-card__context">{{ item.context }}</p>
          </header>
          <dl class="work-card__details">
            <div class="work-card__row">
              <dt class="work-card__label">Problem</dt>
              <dd>{{ item.problem }}</dd>
            </div>
            <div class="work-card__row">
              <dt class="work-card__label">Approach</dt>
              <dd>{{ item.approach }}</dd>
            </div>
            <div class="work-card__row">
              <dt class="work-card__label">Outcome</dt>
              <dd class="work-card__outcome">{{ item.outcome }}</dd>
            </div>
          </dl>
          <ul class="work-card__stack tag-list" aria-label="Stack">
            <li v-for="tech in item.stack" :key="tech" class="tag">{{ tech }}</li>
          </ul>
        </article>
      </div>

      <h3 class="side-projects__title">Side projects</h3>
      <ul class="side-projects">
        <li v-for="project in profile.sideProjects" :key="project.title" class="side-project">
          <div class="side-project__main">
            <h4 class="side-project__name">{{ project.title }}</h4>
            <p class="side-project__description">{{ project.description }}</p>
            <ul class="tag-list" aria-label="Stack">
              <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
            </ul>
          </div>
          <div class="side-project__links">
            <a
              v-for="link in project.links"
              :key="link.href"
              class="text-link"
              :href="link.href"
              target="_blank"
              rel="noreferrer"
              :aria-label="`${project.title} ${link.label}`"
            >
              {{ link.label }}
            </a>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.work {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.work-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-5);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-card);
  background: var(--color-surface);
}

.work-card--featured {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  column-gap: var(--space-7);
  border-color: color-mix(in srgb, var(--color-accent) 35%, var(--color-line));
  background: linear-gradient(var(--color-accent-soft), var(--color-surface) 70%);
}

.work-card--featured .work-card__header {
  grid-row: span 2;
}

.work-card__title {
  font-size: 1.125rem;
  font-weight: 650;
  line-height: 1.3;
}

.work-card--featured .work-card__title {
  font-size: 1.375rem;
  letter-spacing: -0.015em;
}

.work-card__context {
  margin-top: var(--space-1);
  color: var(--color-muted);
  font-size: 0.9rem;
}

.work-card__details {
  display: grid;
  gap: var(--space-3);
  font-size: 0.95rem;
}

.work-card__label {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.work-card__outcome {
  font-weight: 550;
}

.work-card__stack {
  margin-top: auto;
}

.side-projects__title {
  margin-top: var(--space-8);
  margin-bottom: var(--space-4);
  font-size: 1.125rem;
  font-weight: 650;
}

.side-projects {
  border-top: 1px solid var(--color-line);
}

.side-project {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--space-5);
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--color-line);
}

.side-project__name {
  font-size: 1rem;
  font-weight: 650;
}

.side-project__description {
  max-width: 62ch;
  margin-block: var(--space-1) var(--space-3);
  color: var(--color-muted);
  font-size: 0.95rem;
}

.side-project__links {
  display: flex;
  gap: var(--space-4);
  font-size: 0.92rem;
}

@media (max-width: 767px) {
  .work,
  .work-card--featured {
    grid-template-columns: minmax(0, 1fr);
  }

  .work-card--featured .work-card__header {
    grid-row: auto;
  }

  .side-project {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }
}
</style>
