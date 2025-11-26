const DISPOSABLE_DOMAINS = [
  '10minutemail.com',
  'guerrillamail.com',
  'mailinator.com',
  'yopmail.com',
  'tempmail.com',
  'fakeinbox.com',
  'trashmail.com',
  'sharklasers.com',
  'dispostable.com',
  'burnermail.io',
];

const normalize = (value = '') => value.trim().toLowerCase();

export const isDisposableEmail = (email) => {
  const normalizedEmail = normalize(email);
  if (!normalizedEmail.includes('@')) {
    return false;
  }

  const domain = normalizedEmail.split('@').pop();
  return DISPOSABLE_DOMAINS.includes(domain);
};

export const maskContact = (value) => {
  if (!value) {
    return '';
  }

  const normalized = normalize(value);
  if (normalized.includes('@')) {
    const [name, domain] = normalized.split('@');
    const maskedName = name.slice(0, 2).padEnd(name.length, '*');
    return `${maskedName}@${domain}`;
  }

  if (normalized.length <= 4) {
    return normalized.replace(/./g, '*');
  }

  const visible = normalized.slice(-4);
  return `${'*'.repeat(normalized.length - 4)}${visible}`;
};
