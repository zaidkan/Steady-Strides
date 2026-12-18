import type { FieldSchema } from '../content/types';

export type ValidationField = Pick<
  FieldSchema,
  'name' | 'type' | 'required' | 'maxLength'
>;
export type ValidationError = 'required' | 'invalidEmail' | 'tooLong';

// Match the HTML email input rule so the browser and enhanced form agree.
const domainLabel = '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?';
const email = new RegExp(
  "^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@" +
    domainLabel +
    '(?:\\.' +
    domainLabel +
    ')*$',
  'i',
);

export function validateField(
  field: ValidationField,
  value: string,
): ValidationError | null {
  const trimmed = value.trim();
  if (field.required && !trimmed) return 'required';
  if (field.type === 'email' && trimmed && !email.test(trimmed))
    return 'invalidEmail';
  if (field.maxLength !== undefined && value.length > field.maxLength)
    return 'tooLong';
  return null;
}

export function validateForm(
  schema: { fields: readonly ValidationField[] },
  data: FormData,
): Partial<Record<string, ValidationError>> {
  const errors: Partial<Record<string, ValidationError>> = {};
  for (const field of schema.fields) {
    const value = data.get(field.name);
    const error = validateField(field, typeof value === 'string' ? value : '');
    if (error) errors[field.name] = error;
  }
  return errors;
}
