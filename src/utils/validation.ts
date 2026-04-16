export function isBlank(value: string) {
  return value.trim().length === 0;
}

export function isValidEmail(value: string) {
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(value.trim());
}

export function isValidPhone(value: string) {
  return /^[+()0-9\s-]{8,20}$/.test(value.trim());
}

export function isValidPostcode(value: string) {
  return /^[A-Za-z0-9\s-]{3,12}$/.test(value.trim());
}

export function validateSearchTerm(value: string) {
  const term = value.trim();

  if (!term) {
    return 'Please enter a keyword.';
  }

  if (term.length < 2) {
    return 'Search keyword must be at least 2 characters.';
  }

  if (term.length > 60) {
    return 'Search keyword must be 60 characters or less.';
  }

  return '';
}

export function validateEmailField(value: string) {
  if (isBlank(value)) {
    return 'Please enter your email.';
  }

  if (!isValidEmail(value)) {
    return 'Please enter a valid email address.';
  }

  return '';
}
