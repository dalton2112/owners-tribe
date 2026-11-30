<template>
  <article :id="course.id" class="stage-card" :class="course.status">
    <div class="stage-top">
      <span class="stage-icon"><AppIcon :name="course.icon" :size="24" /></span>
      <span class="stage-status" :class="course.status">{{ course.status === 'available' ? 'Available now' : 'Coming soon' }}</span>
    </div>
    <p class="stage-label">{{ course.stage }}</p>
    <h3>
      <RouterLink v-if="course.status === 'available' && course.page" :to="course.page">{{ course.name }}</RouterLink>
      <template v-else>{{ course.name }}</template>
    </h3>
    <p class="stage-best"><strong>Best for:</strong> {{ course.bestFor }}</p>
    <p class="stage-promise">{{ course.promise }}</p>
    <p v-if="course.length || course.price" class="stage-meta">
      <span v-if="course.length">{{ course.length }}</span>
      <span v-if="course.price">{{ course.price }}</span>
    </p>
    <div class="stage-actions">
      <RouterLink v-if="course.status === 'available' && course.page" class="btn btn-gold" :to="course.page">
        See the {{ course.stage }} course
      </RouterLink>
      <button v-else class="btn btn-outline" type="button" @click="notified = true">
        {{ notified ? 'We’ll notify you' : 'Get notified' }}
      </button>
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue';
import AppIcon from './AppIcon.vue';

defineProps({
  course: { type: Object, required: true }
});

const notified = ref(false);
</script>

<style>
.stage-card { display: grid; align-content: start; min-height: 380px; padding: 28px; border: 1px solid var(--border); border-radius: 20px; background: var(--surface); }
.stage-card.available { border-top: 4px solid var(--gold); }
.stage-card.coming { border-top: 4px solid var(--muted); }
.stage-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
.stage-icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--navy); color: var(--gold); }
.stage-status { font-size: 0.78rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
.stage-status.available { color: var(--gold); }
.stage-status.coming { color: var(--muted); }
.stage-label { margin: 0 0 6px; color: var(--gold); font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; }
.stage-card h3 { margin: 0 0 16px; }
.stage-card h3 a { color: inherit; }
.stage-best { color: var(--muted); }
.stage-promise { margin-top: 12px; }
.stage-meta { display: flex; gap: 12px; margin-top: auto; padding-top: 18px; color: var(--muted); }
.stage-actions { margin-top: 22px; }
</style>
