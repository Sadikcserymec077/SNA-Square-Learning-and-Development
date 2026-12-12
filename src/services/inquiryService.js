import { INQUIRY_ENDPOINT_URL } from '../data/siteData';

/**
 * Formats a 10-digit Indian phone number (or international number) into a clean wa.me link.
 */
export function buildWhatsAppFollowUpLink(phone, name, role) {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const text = encodeURIComponent(
    `Hi ${name || 'there'}, thank you for contacting SNA Square Learning & Development (${role}). Let us know a good time to connect.`
  );
  return normalized ? `https://wa.me/${normalized}?text=${text}` : '';
}

/**
 * Submits an inquiry payload to the configured Google Apps Script webhook or Hostinger PHP endpoint.
 * Falls back cleanly to local confirmation when INQUIRY_ENDPOINT_URL is still a placeholder (#...).
 */
export async function submitInquiry(payload) {
  const enrichedPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    whatsappFollowUpLink: buildWhatsAppFollowUpLink(
      payload.phone,
      payload.name,
      payload.role
    ),
  };

  const isConfigured =
    INQUIRY_ENDPOINT_URL && !INQUIRY_ENDPOINT_URL.startsWith('#');

  if (!isConfigured) {
    return { delivered: false, mode: 'preview', payload: enrichedPayload };
  }

  // Use text/plain for cross-origin Google Apps Script requests to avoid CORS preflight failures,
  // while still sending valid JSON that Apps Script's JSON.parse(e.postData.contents) reads cleanly.
  const isCrossOriginGoogleScript = INQUIRY_ENDPOINT_URL.includes(
    'script.google.com'
  );

  const response = await fetch(INQUIRY_ENDPOINT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': isCrossOriginGoogleScript
        ? 'text/plain;charset=utf-8'
        : 'application/json',
    },
    body: JSON.stringify(enrichedPayload),
  });

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}`);
  }

  const result = await response.json().catch(() => null);
  if (result && result.ok === false) {
    throw new Error(result.error || 'Webhook returned an error');
  }

  return { delivered: true, mode: 'live', payload: enrichedPayload };
}
