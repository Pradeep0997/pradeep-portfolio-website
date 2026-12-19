export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  messageMax: 5000,
  requestTimeoutMs: 15000,
};

/**
 * Validates common email formats while rejecting consecutive dots,
 * leading/trailing dots in local or domain parts, and missing TLD labels.
 */
export const isValidEmail = (value) => {
  if (typeof value !== 'string') return false;
  const email = value.trim();
  if (!email || email.length > CONTACT_LIMITS.emailMax) return false;
  if (email.includes('..')) return false;

  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) return false;

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.')) {
    return false;
  }
  if (!domain || domain.startsWith('.') || domain.endsWith('.') || !domain.includes('.')) {
    return false;
  }
  if (/\s/.test(email)) return false;

  const labels = domain.split('.');
  if (labels.some((label) => !label || label.startsWith('-') || label.endsWith('-'))) {
    return false;
  }
  const tld = labels[labels.length - 1];
  return tld.length >= 2 && /^[a-zA-Z]+$/.test(tld);
};

/**
 * Pure validation helper for the contact form.
 * Returns normalized fields, per-field error flags, and a user-facing error message.
 */
export const validateContactForm = (rawInput) => {
  const input = rawInput && typeof rawInput === 'object' ? rawInput : {};
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';
  const botcheck = typeof input.botcheck === 'string' ? input.botcheck : '';

  if (botcheck) {
    return { valid: false, isBot: true, errors: {}, errorMessage: '', values: { name, email, message } };
  }

  const errors = {};
  if (!name || name.length > CONTACT_LIMITS.nameMax) {
    errors.name = true;
  }
  if (!isValidEmail(email)) {
    errors.email = true;
  }
  if (!message || message.length > CONTACT_LIMITS.messageMax) {
    errors.message = true;
  }

  if (Object.keys(errors).length === 0) {
    return { valid: true, isBot: false, errors: {}, errorMessage: '', values: { name, email, message } };
  }

  let errorMessage = 'Please fill in your name, email, and message.';
  if (errors.name && name.length > CONTACT_LIMITS.nameMax) {
    errorMessage = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`;
  } else if (errors.email && email && !isValidEmail(email)) {
    errorMessage = 'Please enter a valid email address.';
  } else if (errors.message && message.length > CONTACT_LIMITS.messageMax) {
    errorMessage = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
  } else if (errors.name && !errors.email && !errors.message) {
    errorMessage = 'Please enter your name.';
  } else if (!errors.name && errors.email && !errors.message) {
    errorMessage = 'Please enter your email address.';
  } else if (!errors.name && !errors.email && errors.message) {
    errorMessage = 'Please enter your message.';
  }

  return { valid: false, isBot: false, errors, errorMessage, values: { name, email, message } };
};
