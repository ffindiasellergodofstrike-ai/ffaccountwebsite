import test from 'node:test';
import assert from 'node:assert/strict';
import { customerLocation } from '../api/checkout.ts';
import { clientIp } from '../server/http.ts';

test('checkout IP uses trusted platform headers and omits invalid values', () => {
  const req = { headers: { 'x-vercel-forwarded-for': '203.0.113.7, 10.0.0.1' }, socket: { remoteAddress: '127.0.0.1' } };
  assert.equal(clientIp(req), '203.0.113.7');
  assert.equal(clientIp({ headers: { 'x-vercel-forwarded-for': 'not-an-ip' }, socket: {} }), undefined);
});

test('Cloud Run client IP uses its forwarded chain only when running on Cloud Run', () => {
  const previous = process.env.K_SERVICE;
  process.env.K_SERVICE = 'kp-india-shop';
  try {
    assert.equal(clientIp({ headers: { 'x-forwarded-for': '203.0.113.8, 10.0.0.1' }, socket: {} }), '203.0.113.8');
  } finally {
    if (previous === undefined) delete process.env.K_SERVICE;
    else process.env.K_SERVICE = previous;
  }
});

test('only valid, bounded customer location coordinates are accepted', () => {
  assert.deepEqual(customerLocation({ latitude: 28.6139, longitude: 77.209, accuracy: 18 }), {
    latitude: 28.6139,
    longitude: 77.209,
    accuracy: 18,
  });
  assert.equal(customerLocation({ latitude: 91, longitude: 77, accuracy: 18 }), undefined);
  assert.equal(customerLocation({ latitude: 28, longitude: 77, accuracy: 0 }), undefined);
});
