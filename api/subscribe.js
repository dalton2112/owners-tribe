const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return parseJson(req.body);

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request body is too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(buffer);
  }
  return parseJson(Buffer.concat(chunks).toString('utf8'));
}

function parseJson(value) {
  if (!value) return {};
  try {
    return JSON.parse(value);
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.statusCode = 400;
    throw error;
  }
}

export default async function subscribe(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, { error: 'Method not allowed.' });
  }

  let body;
  try {
    body = await readBody(req);
  } catch (error) {
    return respond(res, error.statusCode || 400, { error: error.message });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return respond(res, 400, { error: 'A JSON object is required.' });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const firstName = typeof body.firstName === 'string'
    ? body.firstName.trim().slice(0, 100)
    : typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim().slice(0, 100) : '';
  if (!EMAIL_PATTERN.test(email)) {
    return respond(res, 400, { error: 'Enter a valid email address.' });
  }
  if (!firstName || !lastName) {
    return respond(res, 400, { error: 'First name and last name are required.' });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY?.trim();
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID?.trim();
  if (!apiKey || !audienceId) {
    console.error('[mailchimp] Required Mailchimp environment variables are missing or invalid.');
    return respond(res, 503, { error: 'Newsletter signup is not configured.' });
  }

  const url = `https://api.mailchimp.com/3.0/audiences/${encodeURIComponent(audienceId)}/contacts?data_mode=live`;
  const mergeFields = {
    ...(firstName ? { FNAME: firstName } : {}),
    ...(lastName ? { LNAME: lastName } : {})
  };
  const contact = {
    email_channel: {
      email,
      marketing_consent: { status: 'confirmed' }
    },
    merge_fields: mergeFields,
    update_existing: true
  };

  let mailchimpResponse;
  try {
    mailchimpResponse = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(contact),
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    console.error('[mailchimp] Subscription request failed:', error instanceof Error ? error.message : 'Unknown error');
    return respond(res, 502, { error: 'Could not reach the newsletter service. Please try again.' });
  }

  let result;
  try {
    result = await mailchimpResponse.json();
  } catch {
    console.error('[mailchimp] Subscription response was not valid JSON:', mailchimpResponse.status);
    return respond(res, 502, { error: 'The newsletter service returned an invalid response.' });
  }

  if (!result || typeof result !== 'object' || Array.isArray(result)) {
    console.error('[mailchimp] Subscription response had an unexpected format:', mailchimpResponse.status);
    return respond(res, 502, { error: 'The newsletter service returned an invalid response.' });
  }

  if (!mailchimpResponse.ok) {
    console.error('[mailchimp] Subscription request rejected:', mailchimpResponse.status, result.title || 'Unknown error');
    return respond(res, 502, { error: 'Could not subscribe right now. Please try again.' });
  }

  const subscriptionStatus = result.email_channel?.effective_subscription_status?.value;
  if (subscriptionStatus !== 'pending' && subscriptionStatus !== 'subscribed') {
    console.error('[mailchimp] Contact created with unexpected email subscription status:', subscriptionStatus || 'missing');
    return respond(res, 502, { error: 'Mailchimp did not confirm the newsletter subscription.' });
  }

  return respond(res, 200, { ok: true, confirmationRequired: subscriptionStatus === 'pending' });
}
