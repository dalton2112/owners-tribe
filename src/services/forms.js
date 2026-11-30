import { CONFIG } from '@/config';

/**
 * Sends a form to CONFIG.formEndpoint as JSON.
 * formName tells the receiving service which form was used: newsletter, download:<id>, waitlist:<id>, contact, or discovery-call.
 * When no endpoint is set, the submission is logged to the browser console and treated as sent.
 */
export async function submitForm(formName, data) {
  const payload = { form: formName, page: window.location.pathname, submittedAt: new Date().toISOString(), ...data };
  const endpoint = formName === 'newsletter' ? '/api/subscribe' : CONFIG.formEndpoint;

  if (!endpoint) {
    console.info('[forms] No formEndpoint set in src/config.js. Submission not sent:', payload);
    return { ok: true, simulated: true };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
  if (formName === 'newsletter') {
    const result = await response.json();
    return { ok: true, confirmationRequired: result.confirmationRequired === true };
  }
  return { ok: true };
}
