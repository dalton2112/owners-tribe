<template>
  <form class="lead-form" :class="{ 'dark-form': dark }" novalidate @submit.prevent="submit">
    <template v-if="!done">
      <div class="form-row" :class="props.kind === 'newsletter' ? 'three' : 'two'">
        <div class="field">
          <label :for="`${uid}-first-name`">
            First name <span v-if="props.kind !== 'newsletter'" class="opt">(optional)</span>
          </label>
          <input
            :id="`${uid}-first-name`"
            v-model.trim="firstName"
            type="text"
            autocomplete="given-name"
            :required="props.kind === 'newsletter'"
            :aria-invalid="firstNameError ? 'true' : null"
            :aria-describedby="firstNameError ? `${uid}-first-name-err` : null"
            @input="firstNameError = ''"
          />
          <p v-if="firstNameError" :id="`${uid}-first-name-err`" class="field-error">{{ firstNameError }}</p>
        </div>
        <div v-if="props.kind === 'newsletter'" class="field">
          <label :for="`${uid}-last-name`">Last name</label>
          <input
            :id="`${uid}-last-name`"
            v-model.trim="lastName"
            type="text"
            autocomplete="family-name"
            required
            :aria-invalid="lastNameError ? 'true' : null"
            :aria-describedby="lastNameError ? `${uid}-last-name-err` : null"
            @input="lastNameError = ''"
          />
          <p v-if="lastNameError" :id="`${uid}-last-name-err`" class="field-error">{{ lastNameError }}</p>
        </div>
        <div class="field">
          <label :for="`${uid}-email`">Email</label>
          <input
            :id="`${uid}-email`"
            v-model.trim="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="name@company.com"
            required
            :aria-invalid="error ? 'true' : null"
            :aria-describedby="error ? `${uid}-err` : null"
          />
          <p v-if="error" :id="`${uid}-err`" class="field-error">{{ error }}</p>
        </div>
      </div>
      <button class="btn" :class="dark ? 'btn-gold' : 'btn-teal'" type="submit" :disabled="sending">
        {{ sending ? 'Sending…' : label }}
      </button>
      <p class="form-note">{{ note }}</p>
    </template>
    <div v-else class="form-success" role="status">
      <AppIcon name="check" :size="22" />
      <p>{{ successText }}</p>
    </div>
  </form>
</template>

<script setup>
import { computed, ref } from 'vue';
import AppIcon from './AppIcon.vue';
import { submitForm } from '@/services/forms';
import { isEmail, nextUid } from '@/utils/format';

const props = defineProps({
  // newsletter, download (free product sent by email), or waitlist (course or product not on sale yet)
  kind: { type: String, default: 'newsletter' },
  item: { type: Object, default: null },
  label: { type: String, required: true },
  dark: Boolean
});

const uid = nextUid('lead');
const firstName = ref('');
const lastName = ref('');
const email = ref('');
const firstNameError = ref('');
const lastNameError = ref('');
const error = ref('');
const sending = ref(false);
const done = ref(false);
const confirmationRequired = ref(true);

const note = computed(() => {
  if (props.kind === 'newsletter') return 'One email a week. Unsubscribe anytime.';
  if (props.kind === 'waitlist') return 'We’ll email you as soon as it’s available. No spam.';
  return 'We’ll email it to you right away.';
});

const successText = computed(() => {
  const hi = firstName.value ? `, ${firstName.value}` : '';
  if (props.kind === 'newsletter') {
    return confirmationRequired.value
      ? `You’re almost in${hi}. Check ${email.value} to confirm your subscription.`
      : `You’re already subscribed${hi}. Watch ${email.value} for the next issue.`;
  }
  if (props.kind === 'waitlist') return `You’re on the list${hi}. We’ll email ${email.value} as soon as ${props.item.title} is available.`;
  return `Thanks${hi}. The ${props.item.title} is on its way to ${email.value}.`;
});

async function submit() {
  firstNameError.value = props.kind === 'newsletter' && !firstName.value ? 'Enter your first name.' : '';
  lastNameError.value = props.kind === 'newsletter' && !lastName.value ? 'Enter your last name.' : '';
  if (!email.value) {
    error.value = 'Enter your email address, like name@company.com.';
  } else if (!isEmail(email.value)) {
    error.value = 'Check the email address. It should look like name@company.com.';
  } else {
    error.value = '';
  }
  if (firstNameError.value || lastNameError.value || error.value) return;

  sending.value = true;
  try {
    const formName = props.item ? `${props.kind}:${props.item.id}` : props.kind;
    const formData = props.kind === 'newsletter'
      ? { firstName: firstName.value, lastName: lastName.value, email: email.value }
      : { name: firstName.value, email: email.value };
    const result = await submitForm(formName, formData);
    if (props.kind === 'newsletter') confirmationRequired.value = result.confirmationRequired;
    done.value = true;
  } catch (err) {
    error.value = 'The form didn’t send. Check your connection and try again.';
  } finally {
    sending.value = false;
  }
}
</script>
