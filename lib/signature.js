import crypto from 'crypto';

export function signatureMatches(payload, signature, secret) {
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(payload).digest('hex'));
  const given = Buffer.from(String(signature ?? ''));
  // timingSafeEqual throws if the lengths differ.
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}
