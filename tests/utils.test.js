import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  formatINR,
  formatWeight,
  calculateCO2Avoided,
} from '../src/utils/formatters.js';
import {
  PLATFORM_ROLES,
  SUPPORTED_LANGUAGES,
  ORDER_STATUS,
  VEHICLE_TYPES,
} from '../src/utils/constants.js';
import { safeStorage } from '../src/utils/storage.js';

describe('formatINR', () => {
  it('formats standard and Indian-grouped amounts with symbol', () => {
    assert.equal(formatINR(1250), '₹1,250');
    assert.equal(formatINR(125000), '₹1,25,000');
  });

  it('supports omitting the currency symbol', () => {
    assert.equal(formatINR(1250, false), '1,250');
  });

  it('rounds decimal amounts to the nearest rupee', () => {
    assert.equal(formatINR(1250.6), '₹1,251');
    assert.equal(formatINR(1250.4), '₹1,250');
  });

  it('handles invalid inputs gracefully', () => {
    assert.equal(formatINR(NaN), '₹0');
    assert.equal(formatINR(undefined), '₹0');
    assert.equal(formatINR('100', false), '0');
  });
});

describe('formatWeight', () => {
  it('formats weights below 1 kg in grams', () => {
    assert.equal(formatWeight(0.35), '350 g');
    assert.equal(formatWeight(0.05), '50 g');
  });

  it('formats weights of 1 kg or more with precision', () => {
    assert.equal(formatWeight(2.5), '2.50 kg');
    assert.equal(formatWeight(2.5, 1), '2.5 kg');
    assert.equal(formatWeight(1), '1.00 kg');
  });

  it('handles zero and invalid inputs gracefully', () => {
    assert.equal(formatWeight(0), '0.00 kg');
    assert.equal(formatWeight(NaN), '0.00 kg');
    assert.equal(formatWeight('invalid'), '0.00 kg');
  });
});

describe('calculateCO2Avoided', () => {
  it('computes CO2 avoided using the 2.5x mitigation factor', () => {
    assert.equal(calculateCO2Avoided(4), 10);
    assert.equal(calculateCO2Avoided(1.5), 3.75);
  });

  it('returns 0 for non-positive or invalid inputs', () => {
    assert.equal(calculateCO2Avoided(0), 0);
    assert.equal(calculateCO2Avoided(-3), 0);
    assert.equal(calculateCO2Avoided(NaN), 0);
    assert.equal(calculateCO2Avoided(null), 0);
  });
});

describe('platform constants', () => {
  it('defines expected roles and supported languages', () => {
    assert.deepEqual(PLATFORM_ROLES, {
      CITIZEN: 'citizen',
      KABADIWALA: 'kabadiwala',
      RECYCLER: 'recycler',
    });
    assert.deepEqual(SUPPORTED_LANGUAGES, {
      EN: 'en',
      HI: 'hi',
      MR: 'mr',
    });
  });

  it('defines non-empty order statuses and vehicle types', () => {
    assert.ok(Object.keys(ORDER_STATUS).length >= 5);
    assert.ok(Object.keys(VEHICLE_TYPES).length >= 3);
  });
});

describe('safeStorage memory fallback', () => {
  it('stores, retrieves, and removes string values', () => {
    safeStorage.setItem('test_key', 'scrapit');
    assert.equal(safeStorage.getItem('test_key'), 'scrapit');
    safeStorage.removeItem('test_key');
    assert.equal(safeStorage.getItem('test_key'), null);
  });

  it('serializes and parses JSON values', () => {
    const sample = { items: 3, total: 450 };
    safeStorage.setJSON('test_json', sample);
    assert.deepEqual(safeStorage.getJSON('test_json', {}), sample);
    safeStorage.removeItem('test_json');
  });

  it('falls back safely on missing or literal invalid JSON strings', () => {
    const fallback = { ok: false };
    assert.deepEqual(safeStorage.getJSON('missing_key', fallback), fallback);

    safeStorage.setItem('null_key', 'null');
    assert.deepEqual(safeStorage.getJSON('null_key', fallback), fallback);
    safeStorage.removeItem('null_key');

    safeStorage.setItem('undef_key', 'undefined');
    assert.deepEqual(safeStorage.getJSON('undef_key', fallback), fallback);
    safeStorage.removeItem('undef_key');
  });

  it('clears known app keys without affecting unrelated keys', () => {
    safeStorage.setItem('kc_role', 'citizen');
    safeStorage.setItem('unrelated_key', 'keep');
    safeStorage.clearAppKeys();
    assert.equal(safeStorage.getItem('kc_role'), null);
    assert.equal(safeStorage.getItem('unrelated_key'), 'keep');
    safeStorage.removeItem('unrelated_key');
  });
});
