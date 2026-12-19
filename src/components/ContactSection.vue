<script setup lang="ts">
import { profile } from '../content/profile'

const year = new Date().getFullYear()
const [emailUser, emailDomain] = profile.email.split('@')
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="container">
      <div class="contact">
        <h2 id="contact-title" class="contact__title">Contact</h2>
        <p class="contact__text">The fastest way to reach me is email.</p>
        <a class="contact__email" :href="`mailto:${profile.email}`">{{ emailUser }}@<wbr />{{ emailDomain }}</a>
        <ul class="contact__links">
          <li v-for="link in profile.links" :key="link.href">
            <a class="text-link" :href="link.href" target="_blank" rel="noreferrer">{{ link.label }}</a>
          </li>
          <li>
            <a class="text-link" :href="profile.cv" download>Download CV</a>
          </li>
        </ul>
      </div>
      <footer class="contact__footer">
        <p>&copy; {{ year }} {{ profile.name }}</p>
        <p>{{ profile.location }}</p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: var(--space-7);
  border: 1px solid color-mix(in srgb, var(--color-accent) 35%, var(--color-line));
  border-radius: var(--radius-card);
  background: var(--color-accent-soft);
}

.contact__title {
  font-size: 1.625rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.contact__text {
  margin-top: var(--space-2);
  color: var(--color-muted);
}

.contact__email {
  display: inline-block;
  margin-top: var(--space-5);
  color: var(--color-accent-strong);
  font-size: clamp(1.125rem, 5vw, 2rem);
  font-weight: 650;
  letter-spacing: -0.02em;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  transition: color var(--duration);
}

@media (hover: hover) {
  .contact__email:hover {
    color: var(--color-ink);
  }
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
  margin-top: var(--space-5);
}

.contact__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-7);
  color: var(--color-muted);
  font-size: 0.875rem;
}

@media (max-width: 767px) {
  .contact {
    padding: var(--space-5);
  }
}
</style>
