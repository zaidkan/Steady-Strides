import { owner, ui } from './helpers';
import { site } from './site';
import type { FormSchema } from './types';

const error = {
  heading: ui("Your form didn't send."),
  body: ui('Check your internet connection and try again.'),
  email: site.contact.email
    ? ui(`You can also email us at ${site.contact.email}.`)
    : null,
};

export const forms = {
  contact: {
    name: 'contact',
    fields: [
      {
        name: 'name',
        label: owner('Name'),
        type: 'text',
        required: true,
        autocomplete: 'name',
        maxLength: 120,
      },
      {
        name: 'email',
        label: owner('Email'),
        type: 'email',
        required: true,
        autocomplete: 'email',
      },
      {
        name: 'organization',
        label: owner('Organization'),
        type: 'text',
        required: false,
        autocomplete: 'organization',
      },
      {
        name: 'interest',
        label: owner("I'm interested in"),
        type: 'select',
        required: true,
        prefillParam: 'interest',
        options: [
          { value: '', label: ui('Choose one') },
          { value: 'volunteering', label: owner('Volunteering') },
          { value: 'partnership', label: owner('Partnership') },
          { value: 'programs', label: owner('Programs') },
          { value: 'donating', label: owner('Donating') },
          { value: 'other', label: owner('Other') },
        ],
      },
      {
        name: 'message',
        label: owner('Message'),
        type: 'textarea',
        required: true,
        rows: 6,
        maxLength: 5000,
        hint: ui("Please don't include medical details."),
      },
    ],
    submit: ui('Send message'),
    success: {
      heading: ui('Message sent.'),
      body: ui("We'll reply by email."),
    },
    error,
  } satisfies FormSchema,
  volunteer: {
    name: 'volunteer',
    fields: [
      {
        name: 'name',
        label: ui('Name'),
        type: 'text',
        required: true,
        autocomplete: 'name',
      },
      {
        name: 'email',
        label: ui('Email'),
        type: 'email',
        required: true,
        autocomplete: 'email',
      },
      {
        name: 'phone',
        label: ui('Phone'),
        type: 'tel',
        required: false,
        autocomplete: 'tel',
      },
      {
        name: 'area',
        label: ui('City or county'),
        type: 'text',
        required: false,
        autocomplete: 'address-level2',
      },
      {
        name: 'availability',
        label: ui('When are you usually free?'),
        type: 'select',
        required: false,
        options: [
          { value: '', label: ui('Choose one') },
          { value: 'weekdays', label: ui('Weekdays') },
          { value: 'evenings', label: ui('Evenings') },
          { value: 'weekends', label: ui('Weekends') },
          { value: 'not-sure', label: ui('Not sure yet') },
        ],
      },
      {
        name: 'message',
        label: ui('What would you like to help with?'),
        type: 'textarea',
        required: false,
        rows: 4,
      },
    ],
    submit: ui('Send volunteer form'),
    success: {
      heading: ui('Thanks for offering your time.'),
      body: ui("We'll email you about upcoming events."),
    },
    error,
  } satisfies FormSchema,
  partner: {
    name: 'partner',
    fields: [
      {
        name: 'name',
        label: ui('Your name'),
        type: 'text',
        required: true,
        autocomplete: 'name',
      },
      {
        name: 'email',
        label: ui('Email'),
        type: 'email',
        required: true,
        autocomplete: 'email',
      },
      {
        name: 'organization',
        label: ui('Organization name'),
        type: 'text',
        required: true,
        autocomplete: 'organization',
      },
      {
        name: 'orgType',
        label: ui('Type of organization'),
        type: 'select',
        required: true,
        options: [
          { value: '', label: ui('Choose one') },
          { value: 'church', label: ui('Church') },
          { value: 'clinic', label: ui('Clinic') },
          { value: 'school', label: ui('School') },
          { value: 'food-pantry', label: ui('Food pantry') },
          {
            value: 'community-organization',
            label: ui('Community organization'),
          },
          { value: 'other', label: ui('Other') },
        ],
      },
      {
        name: 'area',
        label: ui('City or county'),
        type: 'text',
        required: true,
        autocomplete: 'address-level2',
      },
      {
        name: 'message',
        label: ui('How would you like to work together?'),
        type: 'textarea',
        required: false,
        rows: 4,
      },
    ],
    submit: ui('Send partner request'),
    success: {
      heading: ui('Request sent.'),
      body: ui("We'll email you to set up a time to talk."),
    },
    error,
  } satisfies FormSchema,
  newsletter: {
    name: 'newsletter',
    fields: [
      {
        name: 'email',
        label: ui('Email address'),
        type: 'email',
        required: true,
        autocomplete: 'email',
      },
    ],
    submit: ui('Join the list'),
    success: {
      heading: ui("You're on the list."),
      body: ui("We'll email you when programs and events are announced."),
    },
    error,
  } satisfies FormSchema,
  ui: {
    optional: ui('(optional)'),
    honeypot: ui("Don't fill this out:"),
    sending: ui('Sending…'),
    errorSummary: ui('Check these and try again:'),
    required: {
      name: ui('Enter your name.'),
      email: ui('Enter your email address.'),
      interest: ui("Choose what you're interested in."),
      message: ui('Write your message.'),
      organization: ui("Enter your organization's name."),
      orgType: ui('Choose a type of organization.'),
      area: ui('Enter your city or county.'),
    },
    invalidEmail: ui('Enter an email address like name@example.com.'),
    tooLong: ui('Shorten this to {max} characters or fewer.'),
    privacy: {
      text: ui('We only use this to reply to you.'),
      label: ui('Privacy'),
      href: '/privacy/',
    },
  },
};
