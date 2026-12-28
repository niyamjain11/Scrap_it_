/**
 * Input validation and sanitization utilities for SCRAPIT forms and payloads.
 */

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate a 10-digit Indian mobile number (optionally prefixed with +91 or spaces/hyphens).
 * @param {string|number} phone - Raw phone input.
 * @returns {boolean} True when the normalized digits match a valid Indian mobile number.
 */
export function isValidPhoneIN(phone) {
  if (phone === null || phone === undefined) return false;
  const digits = String(phone).replace(/\D/g, '');
  const normalized = digits.length === 12 && digits.startsWith('91')
    ? digits.slice(2)
    : digits;
  return INDIAN_PHONE_REGEX.test(normalized);
}

/**
 * Validate basic email format.
 * @param {string} email - Raw email string.
 * @returns {boolean} True when the trimmed string looks like a valid email address.
 */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Check whether a weight value is a finite positive number.
 * @param {number|string} weightKg - Weight value in kilograms.
 * @returns {boolean} True when parsed weight is finite and strictly greater than 0.
 */
export function isPositiveWeight(weightKg) {
  if (weightKg === null || weightKg === undefined || weightKg === '') return false;
  const num = Number(weightKg);
  return Number.isFinite(num) && num > 0;
}

/**
 * Normalize and trim user-entered text by collapsing repeated whitespace.
 * @param {string} value - Raw text input.
 * @returns {string} Trimmed string with collapsed internal whitespace.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}
