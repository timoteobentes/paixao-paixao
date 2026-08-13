// Contact form client for the Google Apps Script Web App in apps-script/Code.gs.
//
// Required environment variables:
//   VITE_FORMS_ENDPOINT - deployed Web App URL ending in /exec
//   VITE_FORMS_TOKEN    - same value configured in Apps Script property TOKEN

const ENDPOINT = import.meta.env.VITE_FORMS_ENDPOINT;
const TOKEN = import.meta.env.VITE_FORMS_TOKEN;

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData): Promise<void> {
  if (!ENDPOINT || !TOKEN) {
    throw new Error(
      'Formulario nao configurado: defina VITE_FORMS_ENDPOINT e VITE_FORMS_TOKEN em .env',
    );
  }

  const payload = new URLSearchParams({
    token: TOKEN,
    source: 'site-contact',
    name: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  });

  await fetch(ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    body: payload,
  });
}
