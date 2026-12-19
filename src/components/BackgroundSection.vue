<script setup lang="ts">
import { profile } from '../content/profile'
</script>

<template>
  <section id="background" class="section section--tinted" aria-labelledby="background-title">
    <div class="container">
      <h2 id="background-title" class="section__title">Background</h2>
      <div class="background">
        <div>
          <h3 class="background__heading">Earlier experience</h3>
          <ul class="background__roles">
            <li v-for="role in profile.earlier" :key="role.company" class="background__role">
              <p class="background__period">{{ role.period }}</p>
              <p class="background__title">{{ role.title }}, {{ role.company }}</p>
              <p v-for="item in role.highlights" :key="item" class="background__note">{{ item }}</p>
            </li>
          </ul>
        </div>
        <div class="background__side">
          <div>
            <h3 class="background__heading">Education</h3>
            <p class="background__period">{{ profile.education.period }}</p>
            <p class="background__title">{{ profile.education.school }}</p>
            <p class="background__note">{{ profile.education.degree }}</p>
            <p v-if="profile.education.note" class="background__note">{{ profile.education.note }}</p>
          </div>
          <div>
            <h3 class="background__heading">Languages</h3>
            <ul>
              <li v-for="language in profile.languages" :key="language" class="background__note">{{ language }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.background {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: var(--space-7);
}

.background__heading {
  margin-bottom: var(--space-4);
  color: var(--color-muted);
  font-size: 0.95rem;
  font-weight: 600;
}

.background__roles {
  display: grid;
  gap: var(--space-5);
}

.background__role {
  padding-left: var(--space-4);
  border-left: 2px solid var(--color-line);
}

.background__period {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.background__title {
  font-weight: 600;
}

.background__note {
  color: var(--color-muted);
  font-size: 0.95rem;
}

.background__side {
  display: grid;
  align-content: start;
  gap: var(--space-6);
}

@media (max-width: 767px) {
  .background {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
