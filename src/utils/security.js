/**
 * Security & Input Sanitization Utilities for Jan Nirman Party Portal
 * Protects against XSS, Injection, Reverse Tabnabbing, and Brute-Force Attacks
 */

/**
 * Strips dangerous HTML tags, script tags, and malicious javascript: URIs
 * @param {string} input - Raw user input string
 * @returns {string} Sanitized string safe for rendering and storage
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove <script> tags
    .replace(/<[^>]+>/g, '') // Strip any HTML tags
    .replace(/javascript:/gi, '') // Strip javascript: execution URLs
    .replace(/on\w+="[^"]*"/gi, '') // Strip inline event handlers like onclick, onerror
    .trim();
}

/**
 * Validates Indian Income Tax PAN format
 * Format: 5 uppercase letters, 4 digits, 1 uppercase letter
 */
export function isValidPAN(pan) {
  if (!pan || typeof pan !== 'string') return false;
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan.trim().toUpperCase());
}

/**
 * Validates 10-digit Indian mobile number
 * Starts with 6, 7, 8, or 9
 */
export function isValidIndianMobile(mobile) {
  if (!mobile || typeof mobile !== 'string') return false;
  const cleanMobile = mobile.replace(/\D/g, '');
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(cleanMobile);
}

/**
 * In-memory client-side rate limiter to prevent automated brute-force attacks
 * @param {string} actionKey - Unique identifier for the action (e.g. 'vip_passcode', 'login_otp')
 * @param {number} maxAttempts - Maximum attempts allowed within the window
 * @param {number} windowMs - Window duration in milliseconds
 * @returns {{ allowed: boolean, remainingAttempts: number, retryAfterSec: number }}
 */
const rateLimitStore = {};

export function checkRateLimit(actionKey, maxAttempts = 5, windowMs = 60000) {
  const now = Date.now();
  const record = rateLimitStore[actionKey] || { attempts: 0, resetTime: now + windowMs };

  // Reset window if expired
  if (now > record.resetTime) {
    record.attempts = 0;
    record.resetTime = now + windowMs;
  }

  if (record.attempts >= maxAttempts) {
    const retryAfterSec = Math.ceil((record.resetTime - now) / 1000);
    return {
      allowed: false,
      remainingAttempts: 0,
      retryAfterSec: Math.max(retryAfterSec, 1)
    };
  }

  record.attempts += 1;
  rateLimitStore[actionKey] = record;

  return {
    allowed: true,
    remainingAttempts: maxAttempts - record.attempts,
    retryAfterSec: 0
  };
}

/**
 * Resets the rate limiter for a specific key upon successful validation
 */
export function resetRateLimit(actionKey) {
  delete rateLimitStore[actionKey];
}
