<template>
  <div>
    <section class="page-hero band grain">
      <div class="wrap ito-hero">
        <div>
          <nav class="ito-crumbs" aria-label="Breadcrumb">
            <RouterLink :to="{ name: 'courses' }">Courses</RouterLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Start</span>
          </nav>
          <p class="ito-kicker"><span class="ito-stage">Start</span>The course for starting a business</p>
          <h1>Idea to Open</h1>
          <p class="ito-sub">From business idea to open for business</p>
          <div class="rule"></div>
          <p class="lede">A step-by-step course for starting a business the right way. Work through each step in your workbook, and finish each week with real decisions made.</p>
          <ul class="creds">
            <li>{{ TOTAL_MODULES }} modules plus a bonus</li>
            <li>Self-paced</li>
            <li>Workbooks, templates, and calculators</li>
            <li>About 10 hours a week</li>
          </ul>
          <div class="cta-row">
            <a class="btn btn-gold btn-lg" href="#buy" @click.prevent="jump('buy')">Buy the course</a>
            <a class="btn btn-ghost btn-lg" href="#modules" @click.prevent="jump('modules')">See all {{ TOTAL_MODULES }} modules</a>
          </div>
        </div>
        <div class="ito-covers">
          <img v-for="(cover, index) in COVERS" :key="cover.src" :class="`ito-cover-${index + 1}`" :src="cover.src" :alt="cover.alt" width="640" height="828" />
        </div>
      </div>
    </section>

    <nav class="course-bar" aria-label="On this page">
      <div class="wrap course-bar-inner">
        <RouterLink class="course-bar-name" :to="{ name: 'courses' }" aria-label="All courses">
          <span class="ito-stage">Start</span>
          <span class="course-bar-title">Idea to Open</span>
        </RouterLink>
        <div class="course-bar-links">
          <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" :class="{ active: current === section.id }" :aria-current="current === section.id ? 'true' : null" @click.prevent="jump(section.id)">{{ section.label }}</a>
        </div>
        <a class="btn btn-gold btn-sm course-bar-buy" href="#buy" @click.prevent="jump('buy')">Buy</a>
      </div>
    </nav>

    <section id="overview" class="section">
      <div class="wrap ito-split">
        <div>
          <h2>Is This Course for You?</h2>
          <div class="rule"></div>
          <ul class="checks ito-fit">
            <li v-for="item in fit" :key="item"><AppIcon name="check" :size="20" /><span>{{ item }}</span></li>
          </ul>
        </div>
        <figure class="ito-quote">
          <blockquote><p>A business is something a stranger pays you for, again and again, at a profit.</p></blockquote>
          <figcaption>The three business tests, from Module 1</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-alt">
      <div class="wrap">
        <SectionHead title="How the Course Works" :split="false" />
        <ol class="ito-steps">
          <li v-for="step in how" :key="step.title">
            <span class="svc-icon"><AppIcon :name="step.icon" :size="24" /></span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="modules" class="section">
      <div class="wrap">
        <SectionHead
          title="Inside the Course"
          :text="`All ${TOTAL_MODULES} modules plus the bonus, in the order you’ll do them. Pick any module to see every step, that week’s rule of thumb, and the tools you’ll use.`"
          :split="false"
        />
        <ModuleExplorer :modules="MODULES" :phases="PHASES" :total="TOTAL_MODULES" />
      </div>
    </section>

    <section id="graduation" class="section section-alt">
      <div class="wrap ito-grad">
        <div>
          <p class="ito-kicker ito-kicker-dark">Graduation</p>
          <h2>Finish With 10 Proofs Your Business Is Open</h2>
          <div class="rule"></div>
          <p class="muted">You graduate when you can show all ten. Module 10 ends with a checklist that puts every proof in one place.</p>
        </div>
        <ol class="ito-proofs">
          <li v-for="(proof, index) in proofs" :key="proof">
            <span class="ito-proof-num">{{ index + 1 }}</span>
            <span>{{ proof }}</span>
          </li>
        </ol>
      </div>
    </section>

    <FaqBlock id="faq" :faqs="faqs" />

    <section id="buy" class="section band grain ito-buy">
      <div class="wrap ito-buy-grid">
        <div>
          <h2>Get Idea to Open</h2>
          <div class="rule"></div>
          <p>Everything you need to go from a business idea to open for business, one module at a time.</p>
          <ul class="checks ito-included">
            <li v-for="item in included" :key="item"><AppIcon name="check" :size="20" /><span>{{ item }}</span></li>
          </ul>
        </div>
        <div class="ito-price-card">
          <p class="ito-price-label">Idea to Open, all {{ TOTAL_MODULES }} modules plus the bonus</p>
          <RouterLink class="btn btn-gold btn-lg ito-buy-btn" :to="{ name: 'book' }">Buy the course</RouterLink>
          <p class="ito-price-note">Secure checkout. After you buy, you’ll get access to start Module 1.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <SectionHead title="Already Open? See the Next Courses">
          <p><RouterLink class="text-link" :to="{ name: 'courses' }">All courses</RouterLink></p>
        </SectionHead>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AppIcon from '@/components/AppIcon.vue';
import FaqBlock from '@/components/FaqBlock.vue';
import ModuleExplorer from '@/components/ModuleExplorer.vue';
import SectionHead from '@/components/SectionHead.vue';
import { HOW_COURSES_WORK as how } from '@/content/courses';
import { COVERS, EXTRA_TOOL_COUNT, FAQS as faqs, FIT as fit, MODULES, PHASES, PROOFS as proofs, TOTAL_MODULES } from '@/content/ideaToOpen';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'modules', label: 'Modules' },
  { id: 'graduation', label: 'Graduation' },
  { id: 'faq', label: 'FAQ' }
];
const current = ref('overview');

function jump(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: reduce ? 'auto' : 'smooth' });
  current.value = id;
}

const included = [
  `All ${TOTAL_MODULES} modules, from picking your idea to your first paying customer`,
  'A bonus module on running your first year',
  'A fillable workbook and cheat sheet for each module',
  `${EXTRA_TOOL_COUNT} templates, calculators, scripts, and checklists`,
  'Weekly assignments and a 10-point graduation checklist'
];
</script>

<style>
.ito-crumbs { display: flex; gap: 8px; align-items: center; font-size: 0.9rem; color: #A9B6C7; margin-bottom: 18px; }
.ito-crumbs a { color: #FFFFFF; font-weight: 700; }
.ito-stage {
  display: inline-block; margin-right: 10px; padding: 3px 10px; border-radius: 999px;
  background: var(--gold); color: var(--navy); font-size: 0.78rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
}
.ito-kicker { font-size: 0.82rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 0 0 14px; }
.ito-sub { font-family: var(--serif); font-style: italic; font-size: clamp(1.3rem, 1vw + 1rem, 1.7rem); color: var(--gold); margin: 12px 0 0; }
.ito-hero .creds { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 24px 0 0; }
.ito-hero .creds li {
  padding: 7px 14px; border-radius: 999px; font-size: 0.88rem; font-weight: 700; color: #FFFFFF;
  background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.18);
}
.course-bar {
  position: sticky; top: calc(env(safe-area-inset-top, 0px) + 77px); z-index: 40;
  background: var(--bg); border-bottom: 1px solid var(--border); box-shadow: 0 10px 24px -22px rgba(15, 39, 68, 0.6);
}
.course-bar-inner { display: flex; align-items: center; gap: 18px; min-height: 60px; }
.course-bar-name { display: none; align-items: center; text-decoration: none; flex: none; }
.course-bar-title { font-weight: 800; font-stretch: 108%; color: var(--heading); }
.course-bar-links { display: flex; gap: 4px; overflow-x: auto; flex: 1; scrollbar-width: none; }
.course-bar-links::-webkit-scrollbar { display: none; }
.course-bar-links a {
  flex: none; padding: 8px 12px; border-radius: 999px; text-decoration: none; font-weight: 650; font-size: 0.92rem; color: var(--muted);
}
.course-bar-links a:hover { color: var(--heading); }
.course-bar-links a.active { background: var(--chip); color: var(--chip-text); }
.course-bar-buy { flex: none; }
@media (min-width: 1000px) { .course-bar-name { display: inline-flex; } }
.ito-split, .ito-buy-grid, .ito-grad { display: grid; gap: 36px; }
.ito-fit li { padding: 10px 0; }
.ito-quote { margin: 0; padding: 36px; border-left: 5px solid var(--gold); border-radius: 24px; background: var(--surface-2); }
.ito-quote blockquote { margin: 0; }
.ito-quote p { margin: 0; font-family: var(--serif); font-size: 1.7rem; }
.ito-quote figcaption { margin-top: 16px; color: var(--muted); }
.ito-steps { display: grid; gap: 20px; list-style: none; padding: 0; margin: 0; }
.ito-steps li { padding: 26px; border: 1px solid var(--border); border-radius: 20px; background: var(--surface); }
.svc-icon { display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 12px; border-radius: 12px; background: var(--navy); color: var(--gold); }
.ito-steps p { color: var(--muted); }
.ito-hero { display: grid; gap: 48px; align-items: center; }
@media (min-width: 960px) { .ito-hero { grid-template-columns: 1.25fr 0.75fr; gap: 56px; } }
.ito-covers { position: relative; width: min(100%, 400px); aspect-ratio: 1 / 1.08; margin-inline: auto; }
.ito-covers img { position: absolute; width: 66%; height: auto; border-radius: 10px; box-shadow: 0 34px 60px -28px rgba(0, 0, 0, 0.75); }
.ito-cover-1 { left: 0; top: 4%; transform: rotate(-5deg); }
.ito-cover-2 { right: 0; top: 10%; transform: rotate(4deg); }
@media (max-width: 959px) { .ito-covers { width: min(100%, 300px); } }
.ito-kicker-dark { color: var(--link); }
.ito-proofs { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
.ito-proofs li { display: flex; gap: 14px; align-items: flex-start; padding: 16px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface-2); }
.ito-proof-num { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--gold); color: var(--navy); font-weight: 800; }
.ito-buy { padding-block: clamp(64px,8vw,104px); }
.ito-included li { padding: 8px 0; }
.ito-price-card { display: grid; gap: 16px; padding: 32px; border-radius: 24px; background: #fff; color: var(--navy); }
.ito-price-label { font-weight: 700; }
.ito-buy-btn { width: 100%; }
.ito-price-note { color: #4A5563; font-size: .88rem; }
@media (min-width: 860px) {
  .ito-steps { grid-template-columns: repeat(4, 1fr); }
  .ito-split, .ito-buy-grid { grid-template-columns: 1fr 1fr; align-items: center; }
  .ito-grad { grid-template-columns: .85fr 1.15fr; }
  .ito-proofs { grid-template-columns: 1fr 1fr; }
}
</style>
