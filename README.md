# Paixao & Paixao

Site institucional da Paixao & Paixao, desenvolvido com React, TypeScript, Vite e Tailwind CSS.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui e Radix UI
- Framer Motion
- React Hook Form + Zod
- Google Apps Script para receber mensagens do formulario de contato

## Requisitos

- Node.js 18 ou superior
- npm
- Conta Google com acesso ao Google Planilhas e Apps Script, caso use o formulario de contato em producao

## Instalacao

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O Vite esta configurado para usar a porta `8080`.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

- `dev`: inicia o servidor local do Vite.
- `build`: executa TypeScript e gera a versao de producao em `dist/`.
- `preview`: serve localmente a build gerada.
- `lint`: executa ESLint no projeto.

## Rotas

- `/`: pagina inicial
- `/contato`: formulario e informacoes de contato
- `/servicos/:slug`: pagina de servico
- `/posts`: lista de posts
- `/posts/:slug`: pagina de post
- `/privacidade`: politica de privacidade

## Estrutura

```txt
apps-script/Code.gs        Receptor do formulario para Google Planilhas
lib/formApi.ts             Cliente do formulario usado pelo frontend
public/                    Imagens e arquivos publicos
src/components/            Componentes reutilizaveis
src/components/ui/         Componentes de UI
src/contexts/              Contextos de tema e idioma
src/data/                  Conteudo do site
src/pages/                 Paginas e rotas
```

## Formulario de contato

O formulario em `src/components/ContactForm.tsx` envia os campos abaixo para o Web App do Google Apps Script:

- `name`
- `email`
- `subject`
- `message`

O cliente fica em `lib/formApi.ts` e usa as variaveis de ambiente:

```env
VITE_FORMS_ENDPOINT=https://script.google.com/macros/s/SEU_DEPLOY_ID/exec
VITE_FORMS_TOKEN=um-token-secreto
```

Crie um arquivo `.env` local com esses valores. Em hospedagens como Vercel, Netlify ou Cloudflare Pages, configure as mesmas variaveis no painel do provedor.

## Configuracao do Google Planilhas

1. Crie uma planilha no Google Planilhas.
2. Copie o ID da planilha, que fica na URL entre `/d/` e `/edit`.
3. Crie um projeto no Google Apps Script.
4. Copie o conteudo de `apps-script/Code.gs` para o editor do Apps Script.
5. Em `Configuracoes do projeto > Propriedades do script`, adicione:

```txt
SHEET_ID=ID_DA_PLANILHA
SHEET_NAME=Contatos
TOKEN=mesmo-token-usado-em-VITE_FORMS_TOKEN
NOTIFY_TO=email@opcional.com
```

`SHEET_NAME` e `NOTIFY_TO` sao opcionais. Se `SHEET_NAME` nao for definido, o script usa `Contatos`.

6. Execute `_setupSheet()` uma vez no editor do Apps Script para criar o cabecalho.
7. Implante como Web App:

```txt
Executar como: Eu
Quem tem acesso: Qualquer pessoa
```

8. Copie a URL final do Web App, terminada em `/exec`, para `VITE_FORMS_ENDPOINT`.

## Build de producao

```bash
npm run build
```

A saida fica em `dist/`.

## Observacoes

- O envio do formulario usa `mode: 'no-cors'` para evitar preflight de CORS com o Google Apps Script.
- Por esse motivo, o frontend nao consegue ler a resposta do Apps Script no navegador; sucesso significa que a requisicao foi disparada sem erro local.
- O link de WhatsApp na pagina de contato remove toda a mascara do telefone antes de montar a URL `wa.me`.

Desenvolvido por Amadev