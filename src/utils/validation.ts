/**
 * Input validation utilities for SDK modules.
 *
 * Provides shared validation guards for common input patterns
 * such as addresses, amounts, and numeric ranges.
 */

import { ValidationError } from '../errors';

/**
 * Validate that a Stellar address is properly formatted.
 */
export function validateAddress(address: string, fieldName: string = 'address'): void {
  if (!address || typeof address !== 'string') {
    throw new ValidationError(`${fieldName} must be a non-empty string`);
  }
  // Stellar addresses start with 'G' and are 56 characters long
  if (!address.startsWith('G') || address.length !== 56) {
    throw new ValidationError(`${fieldName} must be a valid Stellar address (G-prefixed, 56 chars)`);
  }
}

/**
 * Validate that an amount is positive (greater than 0).
 */
export function validatePositiveAmount(amount: bigint, fieldName: string = 'amount'): void {
  if (typeof amount !== 'bigint' || amount <= 0n) {
    throw new ValidationError(`${fieldName} must be a positive bigint`);
  }
}

/**
 * Validate that an amount is non-negative (>= 0).
 */
export function validateNonNegativeAmount(amount: bigint, fieldName: string = 'amount'): void {
  if (typeof amount !== 'bigint' || amount < 0n) {
    throw new ValidationError(`${fieldName} must be a non-negative bigint`);
  }
}

/**
 * Validate that a number is within a range.
 */
export function validateRange(
  value: number,
  fieldName: string,
  min: number,
  max: number
): void {
  if (typeof value !== 'number') {
    throw new ValidationError(`${fieldName} must be a number`);
  }
  if (value < min || value > max) {
    throw new ValidationError(`${fieldName} must be between ${min} and ${max}`);
  }
}

/**
 * Validate that two addresses are different.
 */
export function validateDistinctAddresses(
  address1: string,
  address2: string,
  fieldName1: string = 'address1',
  fieldName2: string = 'address2'
): void {
  if (address1 === address2) {
    throw new ValidationError(`${fieldName1} and ${fieldName2} must be different`);
  }
}
