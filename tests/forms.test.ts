import { describe, expect, it } from 'vitest';
import { forms } from '../src/content/forms';
import { validateField, validateForm } from '../src/lib/validate';

const [name, email, organization, interest, message] = forms.contact.fields;
const schemas = [
  forms.contact,
  forms.volunteer,
  forms.partner,
  forms.newsletter,
];

describe('form validators', () => {
  it('requires nonblank values on required fields and accepts empty optional fields', () => {
    expect(validateField(name, '')).toBe('required');
    expect(validateField(name, '  ')).toBe('required');
    expect(validateField(interest, '')).toBe('required');
    expect(validateField(interest, 'partnership')).toBeNull();
    expect(validateField(organization, '')).toBeNull();
    expect(validateField({ ...email, required: false }, '')).toBeNull();
  });

  it.each(['first.last+forms@example.com', 'user@localhost'])(
    'accepts an HTML email address (%s)',
    (value) => expect(validateField(email, value)).toBeNull(),
  );

  it.each([
    'user',
    'user@',
    '@example.com',
    'user name@example.com',
    'user@example..com',
    'user@-example.com',
  ])('rejects an invalid email address (%s)', (value) =>
    expect(validateField(email, value)).toBe('invalidEmail'),
  );

  it('enforces the contact name and message limits at their boundaries', () => {
    expect(validateField(name, 'x'.repeat(120))).toBeNull();
    expect(validateField(name, 'x'.repeat(121))).toBe('tooLong');
    expect(validateField(message, 'x'.repeat(5000))).toBeNull();
    expect(validateField(message, 'x'.repeat(5001))).toBe('tooLong');
  });

  it('returns all field errors and excludes optional and hidden fields', () => {
    const data = new FormData();
    data.set('form-name', 'contact');
    data.set('bot-field', '');
    data.set('email', 'invalid');
    data.set('message', 'x'.repeat(5001));
    expect(validateForm(forms.contact, data)).toEqual({
      name: 'required',
      email: 'invalidEmail',
      interest: 'required',
      message: 'tooLong',
    });

    data.set('name', 'Gallery visitor');
    data.set('email', 'visitor@example.com');
    data.set('interest', 'partnership');
    data.set('message', 'A fixture message.');
    expect(validateForm(forms.contact, data)).toEqual({});
  });

  it.each([
    [forms.contact, ['name', 'email', 'interest', 'message']],
    [forms.volunteer, ['name', 'email']],
    [forms.partner, ['name', 'email', 'organization', 'orgType', 'area']],
    [forms.newsletter, ['email']],
  ])('reports every required field for an empty $name form', (schema, keys) => {
    const errors = validateForm(schema, new FormData());
    expect(Object.keys(errors)).toEqual(keys);
    expect(Object.values(errors).every((error) => error === 'required')).toBe(
      true,
    );
  });
});

it('keeps the frozen Netlify field names and order', () => {
  expect(
    Object.fromEntries(
      schemas.map(({ name, fields }) => [
        name,
        fields.map((field) => field.name),
      ]),
    ),
  ).toMatchInlineSnapshot(`
    {
      "contact": [
        "name",
        "email",
        "organization",
        "interest",
        "message",
      ],
      "newsletter": [
        "email",
      ],
      "partner": [
        "name",
        "email",
        "organization",
        "orgType",
        "area",
        "message",
      ],
      "volunteer": [
        "name",
        "email",
        "phone",
        "area",
        "availability",
        "message",
      ],
    }
  `);
});
