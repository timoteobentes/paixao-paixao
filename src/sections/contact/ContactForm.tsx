import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { OFFICE } from '@/content/office';
import type { AreaSlug } from '@/content/types';
import { useLanguage } from '@/i18n/languageContext';
import { sendContactMessage } from '@/lib/contactApi';
import { ROUTES } from '@/lib/routes';
import { readContactForm, validateContact, type FieldErrors } from './validateContact';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const OTHER_SUBJECT = 'outro';

const fieldClass = (invalid?: boolean) =>
  `min-h-[52px] w-full rounded-[3px] border bg-white px-[15px] py-[13px] text-base text-ink transition-colors focus:border-link focus:outline-2 focus:outline-offset-0 focus:outline-link ${
    invalid ? 'border-error' : 'border-field hover:border-muted'
  }`;

/** Formulário de contato. `initialSubject` vem de ?assunto= na URL. */
export function ContactForm({ initialSubject }: { initialSubject?: AreaSlug }) {
  const { t } = useLanguage();
  const form = t.contact.form;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [sentTo, setSentTo] = useState({ name: '', email: '' });

  const subjectLabel = (value: string) =>
    t.areas.items.find((area) => area.slug === value)?.name ?? form.otherSubject;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const fields = readContactForm(element);
    const found = validateContact(fields);
    setErrors(found);

    // Leva o foco ao primeiro campo com problema.
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      element.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      await sendContactMessage({ ...fields, subject: subjectLabel(fields.subject) });
      setSentTo({ name: fields.name.split(' ')[0], email: fields.email });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="animate-fade border-t-2 border-ink pt-7">
        <h2 className="m-0 font-display text-3xl leading-[1.15] font-normal">{form.sentTitle}</h2>
        <p className="mt-3 mb-0 max-w-[30em] text-body">{form.sentText(sentTo.name, sentTo.email)}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn btn-primary mt-7 min-h-[50px] cursor-pointer px-6 text-[15px]"
        >
          {form.again}
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="animate-fade">
      <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
        <Field id="name" label={form.name} error={errors.name && form.errors.name}>
          <input id="name" name="name" autoComplete="name" aria-invalid={errors.name} aria-describedby="name-error" className={fieldClass(errors.name)} />
        </Field>
        <Field id="email" label={form.email} error={errors.email && form.errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" aria-invalid={errors.email} aria-describedby="email-error" className={fieldClass(errors.email)} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
        <Field id="phone" label={<>{form.phone} <span className="font-normal text-muted">{form.optional}</span></>}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass()} />
        </Field>
        <Field id="subject" label={form.subject} error={errors.subject && form.errors.subject}>
          <div className="relative">
            <select
              id="subject"
              name="subject"
              defaultValue={initialSubject ?? ''}
              aria-invalid={errors.subject}
              aria-describedby="subject-error"
              className={`${fieldClass(errors.subject)} cursor-pointer appearance-none pr-10`}
            >
              <option value="">{form.subjectPlaceholder}</option>
              {t.areas.items.map((area) => (
                <option key={area.slug} value={area.slug}>
                  {area.name}
                </option>
              ))}
              <option value={OTHER_SUBJECT}>{form.otherSubject}</option>
            </select>
            <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 w-3 -translate-y-1/2 text-muted">
              <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </Field>
      </div>

      <Field id="message" label={form.message} error={errors.message && form.errors.message}>
        <textarea
          id="message"
          name="message"
          aria-invalid={errors.message}
          aria-describedby="message-error"
          className={`${fieldClass(errors.message)} min-h-40 resize-y leading-[1.55]`}
        />
      </Field>

      <div className="mt-1.5 mb-[30px]">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-normal text-muted">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent}
            aria-describedby="consent-error"
            className="mt-px size-5 flex-none cursor-pointer accent-link"
          />
          <span>
            {form.consent}{' '}
            <Link to={ROUTES.privacy} className="link-line font-normal">
              {t.footer.privacy}
            </Link>
            .
          </span>
        </label>
        <ErrorText id="consent-error" text={errors.consent && form.errors.consent} className="mt-2 ml-8" />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-0 mb-6 border-l-2 border-error pl-4 text-[15px] text-error">
          {form.failure}{' '}
          <a href={`mailto:${OFFICE.email}`} className="underline underline-offset-4">
            {OFFICE.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn min-h-[50px] cursor-pointer bg-link px-6 text-[15px] text-white hover:bg-brand disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'sending' ? form.sending : form.send}
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: ReactNode;
  error?: string | false;
  children: ReactNode;
}

/** Rótulo + campo + mensagem de erro, sempre no mesmo formato. */
function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="mb-[22px] grid gap-2">
      <label htmlFor={id} className="text-[15px] font-medium">
        {label}
      </label>
      {children}
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}

function ErrorText({ id, text, className = '' }: { id: string; text?: string | false; className?: string }) {
  if (!text) return null;
  return (
    <span id={id} className={`block animate-fade text-sm text-error ${className}`}>
      {text}
    </span>
  );
}
