/**
 * Envia o formulário de contato para o Google Apps Script (apps-script/Code.gs),
 * que grava os dados numa planilha.
 *
 * Variáveis de ambiente (arquivo .env):
 *   VITE_FORMS_ENDPOINT  endereço do Web App publicado, terminando em /exec
 *   VITE_FORMS_TOKEN     o mesmo valor da propriedade TOKEN no Apps Script
 */

const ENDPOINT = import.meta.env.VITE_FORMS_ENDPOINT;
const TOKEN = import.meta.env.VITE_FORMS_TOKEN;

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function sendContactMessage(data: ContactMessage): Promise<void> {
  if (!ENDPOINT || !TOKEN) {
    throw new Error('Formulário não configurado: defina VITE_FORMS_ENDPOINT e VITE_FORMS_TOKEN no .env');
  }

  // A planilha não tem coluna de telefone: ele vai junto da mensagem.
  const message = data.phone ? `${data.message}\n\nTelefone: ${data.phone}` : data.message;

  const payload = new URLSearchParams({
    token: TOKEN,
    source: 'site-contact',
    name: data.name,
    email: data.email,
    subject: data.subject,
    message,
  });

  // "no-cors": o Apps Script não libera leitura da resposta para outros sites,
  // então só sabemos que a requisição saiu. Falha de rede ainda cai no catch.
  await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: payload });
}
