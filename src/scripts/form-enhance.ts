import { validateForm, type ValidationField } from '../lib/validate';

export interface FormConfig {
  fields: (ValidationField & { requiredMessage?: string })[];
  messages: {
    invalidEmail: string;
    tooLong: string;
    sending: string;
  };
}

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function enhance(form: HTMLFormElement, params: URLSearchParams): void {
  if (form.noValidate) return;

  const config = JSON.parse(form.dataset.formConfig ?? '') as FormConfig;
  const { messages } = config;
  const summary = form.querySelector<HTMLElement>('[data-form-summary]')!;
  const summaryList = summary.querySelector('ul')!;
  const failure = form.querySelector<HTMLElement>('[data-form-failure]')!;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>(
    'button[type="submit"]',
  )!;
  const success = form.parentElement!.querySelector<HTMLElement>(
    '[data-form-success]',
  )!;
  const successHeading = success.querySelector('h3')!;
  const submitLabel = submit.textContent;
  let attempted = false;
  let sending = false;

  for (const select of form.querySelectorAll<HTMLSelectElement>(
    'select[data-prefill-param]',
  )) {
    const value = params.get(select.dataset.prefillParam ?? '');
    if (
      value !== null &&
      Array.from(select.options).some((option) => option.value === value)
    ) {
      select.value = value;
    }
  }

  function renderErrors(data: FormData): boolean {
    const errors = validateForm(config, data);
    const items: HTMLLIElement[] = [];

    for (const field of config.fields) {
      const control = form.elements.namedItem(field.name) as FormControl;
      const error = errors[field.name];
      const errorBlock = document.getElementById(`${control.id}-error`)!;
      const errorText = errorBlock.querySelector('[data-field-error]')!;

      errorBlock.hidden = !error;
      if (!error) {
        control.removeAttribute('aria-invalid');
        errorText.textContent = '';
        continue;
      }

      control.setAttribute('aria-invalid', 'true');
      const message =
        error === 'required'
          ? (field.requiredMessage ??
            control.labels?.[0]?.textContent?.trim() ??
            field.name)
          : messages[error].replace('{max}', String(field.maxLength));
      errorText.textContent = message;

      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${control.id}`;
      link.textContent = message;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        control.focus();
      });
      item.append(link);
      items.push(item);
    }

    summaryList.replaceChildren(...items);
    summary.hidden = items.length === 0;
    return items.length === 0;
  }

  form.addEventListener('focusout', (event) => {
    if (
      attempted &&
      !sending &&
      // Keep the submit target in place until an in-progress click can finish.
      !submit.matches(':active') &&
      event.target instanceof HTMLElement &&
      event.target.matches('input:not([type="hidden"]), select, textarea') &&
      !summary.contains(event.relatedTarget as Node | null)
    ) {
      renderErrors(new FormData(form));
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    attempted = true;
    failure.hidden = true;
    const data = new FormData(form);
    if (!renderErrors(data)) {
      summary.focus();
      return;
    }

    sending = true;
    // The shorter "sending" label must not shrink the button.
    submit.style.minInlineSize = `${submit.offsetWidth}px`;
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    submit.textContent = messages.sending;
    status.textContent = messages.sending;

    try {
      const body = new URLSearchParams();
      for (const [name, value] of data) {
        if (typeof value === 'string') body.append(name, value);
      }
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!response.ok) throw new Error('Form submission failed.');

      form.hidden = true;
      success.hidden = false;
      successHeading.focus();
    } catch {
      failure.hidden = false;
      failure.focus();
    } finally {
      sending = false;
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      submit.textContent = submitLabel;
      submit.style.minInlineSize = '';
      status.textContent = '';
    }
  });

  form.noValidate = true;
}

export function init(): void {
  const params = new URLSearchParams(window.location.search);
  for (const form of document.querySelectorAll<HTMLFormElement>(
    'form[data-form-config]',
  )) {
    enhance(form, params);
  }
}
