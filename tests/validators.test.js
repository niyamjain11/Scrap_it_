import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  isValidPhoneIN,
  isValidEmail,
  isPositiveWeight,
  sanitizeText,
} from '../src/utils/validators.js';

describe('isValidPhoneIN', () => {
  it('accepts valid 10-digit and +91 prefixed Indian mobile numbers', () => {
    assert.equal(isValidPhoneIN('9876543210'), true);
    assert.equal(isValidPhoneIN('+91 98765-43210'), true);
    assert.equal(isValidPhoneIN(8123456789), true);
  });

  it('rejects invalid prefixes, lengths, and empty inputs', () => {
    assert.equal(isValidPhoneIN('5876543210'), false);
    assert.equal(isValidPhoneIN('98765'), false);
    assert.equal(isValidPhoneIN('9198765432101'), false);
    assert.equal(isValidPhoneIN(''), false);
    assert.equal(isValidPhoneIN(null), false);
  });
});

describe('isValidEmail', () => {
  it('accepts well-formed email addresses including surrounding whitespace', () => {
    assert.equal(isValidEmail('niyam@example.com'), true);
    assert.equal(isValidEmail('  user.name+tag@scrapit.in  '), true);
  });

  it('rejects malformed or non-string emails', () => {
    assert.equal(isValidEmail('invalid-email'), false);
    assert.equal(isValidEmail('missing@domain'), false);
    assert.equal(isValidEmail('@example.com'), false);
    assert.equal(isValidEmail(12345), false);
  });
});

describe('isPositiveWeight', () => {
  it('accepts positive finite numbers and numeric strings', () => {
    assert.equal(isPositiveWeight(0.5), true);
    assert.equal(isPositiveWeight('12.25'), true);
  });

  it('rejects zero, negatives, blanks, and non-finite values', () => {
    assert.equal(isPositiveWeight(0), false);
    assert.equal(isPositiveWeight(-2), false);
    assert.equal(isPositiveWeight(''), false);
    assert.equal(isPositiveWeight(NaN), false);
    assert.equal(isPositiveWeight(Infinity), false);
    assert.equal(isPositiveWeight(null), false);
  });
});

describe('sanitizeText', () => {
  it('trims edges and collapses repeated whitespace', () => {
    assert.equal(sanitizeText('  Old   Laptop\t\nBox  '), 'Old Laptop Box');
  });

  it('returns an empty string for non-string inputs', () => {
    assert.equal(sanitizeText(null), '');
    assert.equal(sanitizeText(undefined), '');
    assert.equal(sanitizeText(42), '');
  });
});
