/** Regras do formulário de contato. Devolve só os campos com erro. */

export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type FieldErrors = Partial<Record<keyof ContactFields, true>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readContactForm(form: HTMLFormElement): ContactFields {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '').trim();

  return {
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    subject: text('subject'),
    message: text('message'),
    consent: data.get('consent') === 'on',
  };
}

export function validateContact(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  if (fields.name.length < 2) errors.name = true;
  if (!EMAIL_PATTERN.test(fields.email)) errors.email = true;
  if (!fields.subject) errors.subject = true;
  if (fields.message.length < 10) errors.message = true;
  if (!fields.consent) errors.consent = true;
  return errors;
}
