<template>
  <div>
    <section class="page-hero band grain">
      <div class="wrap">
        <p class="hub-kicker">Courses with Adam Bell</p>
        <h1>A Course for Every Stage of Ownership</h1>
        <div class="rule"></div>
        <p class="lede">
          Self-paced courses for starting, growing, and selling a business. Pick the one that fits where your business is today.
        </p>
        <nav class="hub-jump" aria-label="Jump to a course">
          <RouterLink v-for="c in STAGE_COURSES" :key="c.id" class="hub-jump-link" :to="courseLink(c)">
            <AppIcon :name="c.icon" :size="18" />{{ c.stage }}<span>{{ c.status === 'available' ? 'Available now' : 'Coming soon' }}</span>
          </RouterLink>
        </nav>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <SectionHead
          title="Where Is Your Business Today?"
          text="Each course matches one of the three stages: starting, scaling, or selling."
        />
        <div class="stage-grid">
          <CourseStageCard v-for="c in STAGE_COURSES" :key="c.id" :course="c" />
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="wrap">
        <SectionHead title="How Every Course Works" :split="false" />
        <ol class="hub-how">
          <li v-for="(step, index) in HOW_COURSES_WORK" :key="step.title">
            <span class="hub-how-num">{{ index + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="cta-band">
      <div class="wrap">
        <div class="cta-card band grain">
          <img class="cta-card-crest" :src="crest" alt="" aria-hidden="true" />
          <div>
            <h2>Rather Have Adam Do It With You?</h2>
            <p>Every course has a matching service. If you’d rather have a team behind you than learn it yourself, start with Services.</p>
          </div>
          <div class="cta-row hub-cta-row">
            <RouterLink class="btn btn-gold btn-lg" :to="{ name: 'services' }">See Services</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import AppIcon from '@/components/AppIcon.vue';
import CourseStageCard from '@/components/CourseStageCard.vue';
import SectionHead from '@/components/SectionHead.vue';
import crest from '@/assets/crest.webp';
import { STAGE_COURSES, HOW_COURSES_WORK, courseLink } from '@/content/courses';
</script>

<style>
.hub-kicker { font-size: 0.82rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 0 0 14px; }
.hub-jump { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
.hub-jump-link {
  display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; text-decoration: none;
  color: #FFFFFF; font-weight: 800; border: 1.5px solid rgba(255, 255, 255, 0.28);
}
.hub-jump-link:hover { background: rgba(255, 255, 255, 0.08); border-color: #FFFFFF; }
.hub-jump-link svg { color: var(--gold); }
.hub-jump-link span { font-weight: 600; font-size: 0.82rem; color: #A9B6C7; }
.stage-grid { display: grid; gap: 20px; }
@media (min-width: 900px) { .stage-grid { grid-template-columns: repeat(3, 1fr); } }
.hub-how { list-style: none; padding: 0; margin: 0; display: grid; gap: 20px; }
@media (min-width: 860px) { .hub-how { grid-template-columns: repeat(4, 1fr); } }
.hub-how li { padding: 24px; border-radius: 18px; background: var(--surface); border: 1px solid var(--border); }
.hub-how-num { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--gold); font-weight: 800; color: var(--heading); margin-bottom: 14px; }
.hub-how h3 { margin-bottom: 6px; }
.hub-how p { margin: 0; color: var(--muted); }
.cta-band { padding-block: clamp(56px, 7vw, 96px); }
.cta-card { position: relative; overflow: hidden; display: grid; gap: 28px; align-items: center; padding: clamp(30px, 5vw, 64px); border-radius: 28px; }
@media (min-width: 900px) { .cta-card { grid-template-columns: 1fr auto; gap: 56px; } }
.cta-card h2 { max-width: 20ch; margin-bottom: 12px; }
.cta-card p { margin: 0; }
.cta-card-crest { position: absolute; right: -60px; bottom: -80px; width: 300px; opacity: 0.08; pointer-events: none; }
.hub-cta-row { margin-top: 0; }
</style>
