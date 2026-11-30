<template>
  <div ref="root" class="mx">
    <div class="mx-nav">
      <label class="mx-select-wrap">
        <span class="sr-only">Choose a module</span>
        <select v-model.number="active" class="mx-select">
          <option v-for="(m, i) in modules" :key="m.number" :value="i">{{ moduleLabel(m) }}: {{ m.title }}</option>
        </select>
      </label>
      <nav class="mx-list" aria-label="Modules">
        <div v-for="(ph, pi) in phases" :key="ph.title" class="mx-group">
          <p class="mx-phase"><span>Phase {{ pi + 1 }}</span>{{ ph.title }}</p>
          <button
            v-for="m in modulesIn(ph)"
            :key="m.number"
            class="mx-item"
            type="button"
            :aria-pressed="current.number === m.number"
            :aria-controls="`mx-panel-${m.number}`"
            @click="select(indexOf(m))"
          >
            <span class="mx-num" :class="{ bonus: m.bonus }">{{ m.bonus ? 'Bonus' : m.number }}</span>
            <span class="mx-item-text">{{ m.title }}</span>
          </button>
        </div>
      </nav>
    </div>

    <div class="mx-panels">
      <article
        v-for="(m, i) in modules"
        v-show="active === i"
        :id="`mx-panel-${m.number}`"
        :key="m.number"
        class="mx-panel"
        :aria-labelledby="`mx-title-${m.number}`"
      >
        <p class="mx-kicker"><span>{{ m.bonus ? 'Bonus module' : `Module ${m.number} of ${total}` }}</span><span class="mx-kicker-phase">{{ phaseOf(m).title }}</span></p>
        <h3 :id="`mx-title-${m.number}`" class="mx-title">{{ m.title }}</h3>
        <p class="mx-summary">{{ m.summary }}</p>
        <p class="mx-length"><AppIcon name="clock" :size="16" />{{ m.steps.length }} steps, {{ m.length }}</p>

        <div class="mx-body">
          <ol class="mx-steps">
            <li v-for="(s, n) in m.steps" :key="s.title">
              <span class="mx-step-num">{{ n + 1 }}</span>
              <span class="mx-step-text">
                <strong>{{ s.title }}</strong>
                <small v-if="s.text">{{ s.text }}</small>
              </span>
              <span v-if="s.time" class="mx-time">{{ s.time }}</span>
            </li>
          </ol>
          <div class="mx-side">
            <aside class="mx-rule">
              <h4>This week’s rule of thumb</h4>
              <p>{{ m.rule }}</p>
            </aside>
            <aside class="mx-tip">
              <h4>{{ m.tip.title }}</h4>
              <div v-if="m.tip.never" class="mx-ask">
                <div>
                  <p class="mx-ask-label mx-never">Never ask</p>
                  <ul><li v-for="l in m.tip.never" :key="l">“{{ l }}”</li></ul>
                </div>
                <div>
                  <p class="mx-ask-label mx-always">Always ask</p>
                  <ul><li v-for="l in m.tip.always" :key="l">“{{ l }}”</li></ul>
                </div>
              </div>
              <ol v-else-if="m.tip.lines" class="mx-tip-lines"><li v-for="l in m.tip.lines" :key="l">{{ l }}</li></ol>
              <template v-else-if="m.tip.formula">
                <p class="mx-formula">{{ m.tip.formula }}</p>
                <p class="mx-example">Example: {{ m.tip.example }}</p>
              </template>
              <p v-else>{{ m.tip.text }}</p>
            </aside>
          </div>
        </div>

        <h4 class="mx-tools-title">Tools you’ll use in this module</h4>
        <div class="mx-tools">
          <article v-for="t in m.tools" :key="t.title" class="mx-tool">
            <div v-if="t.kind === 'calc'" class="mx-art mx-calc" aria-hidden="true">
              <span class="calc-row"><span>Usable cash</span><b>$12,000</b></span>
              <span class="calc-row"><span>Monthly gap</span><b>$1,500</b></span>
              <span class="calc-result"><span>Runway</span><b>8 months</b></span>
              <span class="calc-note">Worked example included</span>
            </div>
            <div v-else-if="t.kind === 'excel'" class="mx-art mx-sheet" aria-hidden="true">
              <span class="sheet-tag">Excel</span>
              <span class="sheet-grid"><i v-for="c in 24" :key="c"></i></span>
              <span class="sheet-name">{{ t.title }}</span>
            </div>
            <div v-else class="mx-art">
              <img :src="t.img" :alt="t.alt" width="480" height="621" loading="lazy" />
            </div>
            <h5>{{ t.title }}</h5>
            <p>{{ t.text }}</p>
          </article>
        </div>

        <div class="mx-pager">
          <button v-if="i > 0" class="mx-page prev" type="button" @click="select(i - 1, true)">
            <AppIcon name="arrow" :size="18" />
            <span><small>Previous</small>{{ moduleLabel(modules[i - 1]) }}: {{ modules[i - 1].title }}</span>
          </button>
          <span v-else></span>
          <button v-if="i < modules.length - 1" class="mx-page next" type="button" @click="select(i + 1, true)">
            <span><small>Next</small>{{ moduleLabel(modules[i + 1]) }}: {{ modules[i + 1].title }}</span>
            <AppIcon name="arrow" :size="18" />
          </button>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import AppIcon from './AppIcon.vue';

const props = defineProps({
  modules: { type: Array, required: true },
  phases: { type: Array, required: true },
  total: { type: Number, required: true },
  // Space to leave at the top when scrolling back to the explorer (header plus course bar).
  offset: { type: Number, default: 150 }
});

const root = ref(null);
const active = ref(0);
const current = computed(() => props.modules[active.value]);

const moduleLabel = (m) => (m.bonus ? 'Bonus module' : `Module ${m.number}`);
const indexOf = (m) => props.modules.findIndex((x) => x.number === m.number);
const modulesIn = (ph) => ph.modules.map((n) => props.modules.find((m) => m.number === n)).filter(Boolean);
const phaseOf = (m) => props.phases.find((ph) => ph.modules.includes(m.number)) || { title: '' };

function select(i, scroll = false) {
  active.value = i;
  if (!scroll || !root.value) return;
  const top = root.value.getBoundingClientRect().top + window.scrollY - props.offset;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
</script>

<style>
.mx { display: grid; gap: 28px; align-items: start; }
@media (min-width: 1000px) { .mx { grid-template-columns: 300px 1fr; gap: 40px; } }
.mx-select-wrap { display: block; }
.mx-select { width: 100%; font-weight: 700; color: var(--heading); }
.mx-list { display: none; }
@media (min-width: 1000px) {
  .mx-select-wrap { display: none; }
  .mx-nav { position: sticky; top: calc(env(safe-area-inset-top, 0px) + 150px); max-height: calc(100vh - 170px); overflow-y: auto; padding-right: 4px; }
  .mx-list { display: grid; gap: 18px; }
}
.mx-group { display: grid; gap: 6px; }
.mx-phase { display: flex; align-items: baseline; gap: 8px; margin: 0 0 2px; font-size: 0.82rem; font-weight: 750; color: var(--heading); }
.mx-phase span { color: var(--link); font-weight: 700; }
.mx-item {
  display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 10px 12px; border-radius: 12px; cursor: pointer;
  background: transparent; border: 1.5px solid transparent; color: var(--text); font-weight: 650; font-size: 0.95rem; line-height: 1.3;
}
.mx-item:hover { background: var(--surface-2); }
.mx-item[aria-pressed="true"] { background: var(--band); color: #FFFFFF; }
.mx-num {
  flex: none; min-width: 34px; height: 34px; padding: 0 6px; border-radius: 17px; display: grid; place-items: center;
  background: var(--chip); color: var(--chip-text); font-weight: 800; font-size: 0.88rem;
}
.mx-num.bonus { background: var(--gold); color: var(--navy); font-size: 0.72rem; }
.mx-item[aria-pressed="true"] .mx-num { background: var(--gold); color: var(--navy); }

.mx-panel { padding: clamp(22px, 3vw, 36px); border-radius: 24px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); min-width: 0; }
.mx-kicker { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 0 0 8px; font-size: 0.85rem; font-weight: 700; color: var(--link); }
.mx-kicker-phase { color: var(--muted); font-weight: 600; padding-left: 12px; border-left: 2px solid var(--border); }
.mx-title { font-size: clamp(1.5rem, 1.2vw + 1.1rem, 2.1rem); font-stretch: 110%; margin-bottom: 10px; }
.mx-summary { color: var(--text); margin-bottom: 8px; }
.mx-length { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 24px; color: var(--muted); font-weight: 600; font-size: 0.92rem; }
.mx-body { display: grid; gap: 24px; align-items: start; }
@media (min-width: 1240px) { .mx-body { grid-template-columns: 1.4fr 1fr; gap: 32px; } }
.mx-steps { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--border); }
.mx-steps li { display: grid; grid-template-columns: 36px 1fr auto; gap: 14px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border); }
.mx-step-num { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--gold); font-weight: 800; font-size: 0.9rem; color: var(--heading); }
.mx-step-text strong { display: block; color: var(--heading); line-height: 1.3; }
.mx-step-text small { display: block; color: var(--muted); font-size: 0.9rem; line-height: 1.4; }
.mx-time { color: var(--muted); font-size: 0.85rem; white-space: nowrap; }
.mx-side { display: grid; gap: 14px; }
.mx-rule { padding: 22px; border-radius: 18px; background: var(--band); color: #D3DBE6; }
.mx-rule h4 { color: #FFFFFF; margin-bottom: 8px; font-size: 1rem; }
.mx-rule p { margin: 0; }
.mx-tip { padding: 22px; border-radius: 18px; background: var(--surface-2); border: 1px solid var(--border); }
.mx-tip h4 { margin-bottom: 10px; font-size: 1rem; }
.mx-tip p { margin: 0; }
.mx-tip-lines { margin: 0; padding-left: 1.2em; }
.mx-tip-lines li { padding: 2px 0; font-weight: 600; }
.mx-formula { font-weight: 800; color: var(--heading); font-size: 1.05rem; margin-bottom: 6px !important; }
.mx-example { color: var(--muted); font-size: 0.92rem; }
.mx-ask { display: grid; gap: 12px; }
.mx-ask ul { list-style: none; padding: 0; margin: 0; }
.mx-ask li { padding: 2px 0; font-size: 0.95rem; }
.mx-ask-label { margin: 0 0 4px !important; font-size: 0.8rem; font-weight: 800; }
.mx-never { color: var(--error); }
.mx-always { color: var(--link); }

.mx-tools-title { margin: 32px 0 14px; font-size: 1.05rem; }
.mx-tools { display: grid; gap: 18px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); }
.mx-tool { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.mx-tool h5 { margin: 0; font-size: 1rem; font-weight: 750; color: var(--heading); }
.mx-tool p { margin: 0; color: var(--muted); font-size: 0.92rem; }
.mx-art {
  display: grid; place-items: center; height: 220px; padding: 18px; border-radius: 16px; margin-bottom: 6px; overflow: hidden;
  background-color: var(--band); background-image: var(--grain);
}
.mx-art img { height: 100%; width: auto; border-radius: 5px; box-shadow: 0 20px 40px -22px rgba(0, 0, 0, 0.7); }
.mx-calc { align-content: center; gap: 8px; justify-items: stretch; }
.mx-calc .calc-row, .mx-calc .calc-result { display: flex; justify-content: space-between; gap: 12px; padding: 9px 12px; border-radius: 9px; background: #FFFFFF; color: var(--navy); font-size: 0.85rem; }
.mx-calc .calc-result { background: var(--gold); font-weight: 700; }
.mx-calc .calc-note { text-align: center; color: #A9B6C7; font-size: 0.75rem; }
.mx-sheet { align-content: center; gap: 10px; justify-items: center; }
.sheet-tag { padding: 3px 10px; border-radius: 6px; background: #1D6F42; color: #FFFFFF; font-size: 0.75rem; font-weight: 800; }
.sheet-grid { display: grid; grid-template-columns: repeat(6, 22px); gap: 3px; padding: 8px; border-radius: 8px; background: #FFFFFF; }
.sheet-grid i { display: block; height: 12px; border-radius: 2px; background: #E5EBF1; }
.sheet-grid i:nth-child(-n + 6) { background: #C9D6E2; }
.sheet-grid i:nth-child(6n) { background: #F3E3BD; }
.sheet-name { color: #FFFFFF; font-weight: 700; font-size: 0.85rem; text-align: center; }

.mx-pager { display: flex; justify-content: space-between; gap: 12px; margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--border); }
.mx-page {
  display: inline-flex; align-items: center; gap: 12px; max-width: 48%; padding: 12px 16px; border-radius: 14px; cursor: pointer; text-align: left;
  background: var(--surface-2); border: 1px solid var(--border); color: var(--heading); font-weight: 700; line-height: 1.3;
}
.mx-page:hover { border-color: var(--heading); }
.mx-page small { display: block; color: var(--muted); font-weight: 600; font-size: 0.8rem; }
.mx-page.prev svg { transform: rotate(180deg); }
.mx-page.next { text-align: right; margin-left: auto; }
.mx-page svg { flex: none; color: var(--link); }
</style>
