# Paixão & Paixão Advogados Associados

Site institucional do escritório, com página inicial, páginas das 5 áreas de atuação, publicações, artigos, contato e política de privacidade. Funciona em português e inglês (botão "PT / EN" no topo).

## Tecnologias

- **React 19 + TypeScript**: os componentes das páginas.
- **React Router 7**: as rotas.
- **Vite 8**: servidor de desenvolvimento e build.
- **Tailwind CSS v4**: estilos. Cores, fontes e animações ficam em `src/index.css` (não existe `tailwind.config`).
- **Google Apps Script**: recebe o formulário de contato e grava numa planilha.

Não há bibliotecas de animação nem de componentes: os efeitos são CSS e duas APIs do navegador (`IntersectionObserver` e `requestAnimationFrame`).

## Como rodar

Precisa do Node.js 20.19 (ou 22.12) ou mais novo, exigência do Vite 8.

```bash
npm install      # instala as dependências
npm run dev      # abre o site em http://localhost:8080
```

| Comando | O que faz |
|---|---|
| `npm run build` | Confere os tipos e gera o site pronto em `dist/` |
| `npm run preview` | Abre a versão de `dist/` para conferir antes de publicar |
| `npm run lint` | Procura problemas no código |

## Rotas

| Endereço | Página |
|---|---|
| `/` | Início |
| `/solucoes/:slug` | Uma área de atuação (ex.: `/solucoes/contratos-digitais`) |
| `/publicacoes` | Lista de publicações, com filtro por categoria |
| `/publicacoes/:slug` | Um artigo |
| `/contato` | Formulário. `?assunto=contratos-digitais` já escolhe o assunto |
| `/privacidade` | Política de privacidade |

Os endereços do site antigo (`/servicos/...`, `/posts` e `/posts/...`) redirecionam para os novos.

**Links para seções sem "#" na URL:** use `<SectionLink section="areas">` (`src/components/ui/SectionLink.tsx`) em vez de `<a href="/#areas">`. Ele leva para `/` e guarda a seção no histórico do navegador; o hook `useScrollOnNavigate` rola até ela e a URL fica limpa. Endereços antigos com "#" (ex.: `/#equipe`) ainda funcionam: o site rola até a seção e tira o "#".

## Estrutura

```
apps-script/Code.gs        recebe o formulário e grava na planilha
public/team/               fotos da equipe (.webp)
src/
  content/                 TODO o texto do site
    pt.ts / en.ts          textos em português e em inglês
    types.ts               o "molde" dos textos (avisa se faltar tradução)
    office.ts              contatos, endereço, equipe (nomes, OAB, fotos)
    posts.ts               publicações e artigos
  i18n/                    idioma escolhido (PT/EN) e acesso aos textos
  components/
    layout/                faixa colorida, cabeçalho, rodapé, logo, PT/EN
    ui/                    peças reutilizadas (título de seção, perguntas, etc.)
  sections/
    home/                  as seções da página inicial, uma por arquivo
    contact/               formulário de contato e suas regras
  pages/                   uma página por arquivo
  hooks/                   comportamentos reutilizáveis (ver abaixo)
  lib/                     rotas, datas e envio do formulário
  index.css                tema: cores, fontes, botões e animações
```

## Como fazer mudanças comuns

- **Mudar um texto:** edite `src/content/pt.ts` e o mesmo trecho em `en.ts`.
- **Nova publicação:** adicione um item em `src/content/posts.ts`. A lista se ordena pela data.
- **Telefone, e-mail ou endereço:** `src/content/office.ts` (e as frases que citam o endereço em `pt.ts`/`en.ts`).
- **Redes sociais do escritório:** preencha `OFFICE_SOCIALS` em `office.ts`. A coluna "Redes" do rodapé aparece sozinha.
- **Nova pessoa na equipe:** adicione em `TEAM` (`office.ts`), a foto em `public/team/` e o cargo/biografia em `pt.ts` e `en.ts`.

## Efeitos de experiência

| Efeito | Onde fica |
|---|---|
| Blocos sobem e aparecem ao entrar na tela | `components/ui/Reveal.tsx` + `hooks/useReveal.ts` |
| Fotos da equipe "abrem" de baixo para cima no topo | animação `photo-reveal` em `index.css` |
| Cabeçalho ganha sombra ao rolar | `hooks/useScrolled.ts` |
| Menu destaca a seção que está na tela | `hooks/useActiveSection.ts` |
| Abas trocam com fade e funcionam pelas setas do teclado | `hooks/useTabKeys.ts` |
| Barra de progresso de leitura no artigo | `components/ui/ReadingProgress.tsx` |
| Páginas entram com fade e voltam ao topo; links de seção rolam até ela | `hooks/useScrollOnNavigate.ts` |
| Perguntas frequentes abrem e fecham deslizando | `components/ui/FaqList.tsx` |

Quem ativou "reduzir movimento" no sistema vê tudo parado.

## Formulário de contato

O formulário (`src/sections/contact/ContactForm.tsx`) valida os campos no navegador e envia para o Web App do Google Apps Script pelo arquivo `src/lib/contactApi.ts`. Campos enviados: `name`, `email`, `subject` e `message`. O telefone, quando preenchido, vai no fim da mensagem, porque a planilha não tem coluna para ele.

Crie um arquivo `.env` (ele não vai para o git) com:

```env
VITE_FORMS_ENDPOINT=https://script.google.com/macros/s/SEU_DEPLOY_ID/exec
VITE_FORMS_TOKEN=um-token-secreto
```

Na hospedagem (Vercel, Netlify etc.), configure as mesmas variáveis no painel.

### Configurar a planilha

1. Crie uma planilha no Google Planilhas e copie o ID dela (fica na URL, entre `/d/` e `/edit`).
2. Crie um projeto no Google Apps Script e cole o conteúdo de `apps-script/Code.gs`.
3. Em **Configurações do projeto > Propriedades do script**, adicione:

   ```txt
   SHEET_ID=ID_DA_PLANILHA
   SHEET_NAME=Contatos            (opcional)
   TOKEN=mesmo-valor-de-VITE_FORMS_TOKEN
   NOTIFY_TO=email@opcional.com   (opcional)
   ```

4. Rode `_setupSheet()` uma vez no editor para criar o cabeçalho.
5. Implante como **Web App** (Executar como: Eu; Quem tem acesso: Qualquer pessoa).
6. Copie a URL que termina em `/exec` para `VITE_FORMS_ENDPOINT`.

O envio usa `mode: 'no-cors'`, porque o Apps Script não libera a leitura da resposta para outros sites. Por isso o site só sabe que a mensagem saiu; uma falha de rede aparece como erro na tela.

## Acessibilidade

- Link "Pular para o conteúdo" no topo (aparece com Tab).
- Abas seguem o padrão WAI-ARIA (setas, Home e End).
- Ao clicar num link de seção, o foco do teclado vai junto para a seção.
- Perguntas frequentes usam `aria-expanded`; a resposta fechada sai da ordem do Tab.
- Erros do formulário ficam ligados ao campo e o foco vai para o primeiro campo com problema.
- Menu do celular fecha com Esc.

Desenvolvido por [AmaDev](https://amadev.com.br).
