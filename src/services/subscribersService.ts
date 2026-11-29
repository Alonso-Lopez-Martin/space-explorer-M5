import type { SubscriptionFormValues } from '../schemas/subscriptionSchema';

const SUBSCRIBERS_API = '/api/subscribers';

export async function registerSubscriber(data: SubscriptionFormValues): Promise<{ ok: boolean; id: string }> {
  const response = await fetch(SUBSCRIBERS_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`No se pudo completar la suscripción (HTTP ${response.status}).`);
  }

  return (await response.json()) as { ok: boolean; id: string };
}