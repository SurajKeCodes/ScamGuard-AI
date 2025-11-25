import { PaymentValidationResult } from '../types';

// Luhn Algorithm for Credit Card Validation
export const validateCreditCard = (cardNumber: string): PaymentValidationResult => {
  const sanitized = cardNumber.replace(/[\s-]/g, '');
  
  if (!/^\d+$/.test(sanitized)) {
    return { isValidFormat: false, type: 'CREDIT_CARD', error: 'Contains non-numeric characters' };
  }

  if (sanitized.length < 13 || sanitized.length > 19) {
    return { isValidFormat: false, type: 'CREDIT_CARD', error: 'Invalid length' };
  }

  let sum = 0;
  let shouldDouble = false;

  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i));

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  const isValid = sum % 10 === 0;

  // Simple BIN check (Issuer Identification)
  let provider = 'Unknown';
  if (/^4/.test(sanitized)) provider = 'Visa';
  else if (/^5[1-5]/.test(sanitized)) provider = 'MasterCard';
  else if (/^3[47]/.test(sanitized)) provider = 'American Express';
  else if (/^6(?:011|5)/.test(sanitized)) provider = 'Discover';

  return {
    isValidFormat: isValid,
    type: 'CREDIT_CARD',
    provider,
    error: isValid ? undefined : 'Invalid checksum (Luhn Algorithm failed)'
  };
};

// UPI ID Validation (Regex based)
export const validateUPI = (upiId: string): PaymentValidationResult => {
  // Basic Regex for VPA: username@handle
  const upiRegex = /^[\w.-]+@[\w.-]+$/;
  const isValid = upiRegex.test(upiId);

  return {
    isValidFormat: isValid,
    type: 'UPI',
    provider: isValid ? upiId.split('@')[1] : undefined,
    error: isValid ? undefined : 'Invalid UPI format (username@bank)'
  };
};