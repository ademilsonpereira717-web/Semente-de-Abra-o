# Igreja Cristã Semente de Abraão Renovada — Site

Site institucional estático (HTML, CSS e JavaScript), responsivo, acessível e sem dependências de servidor. Pronto para GitHub Pages e Cloudflare.

## Estrutura
| Arquivo | Função |
| --- | --- |
| `index.html` | Conteúdo, estrutura, emblema SVG e dados estruturados (Schema.org `Church`) |
| `style.css` | Paleta do logo, tipografia, layout, animações e responsividade |
| `script.js` | Menu, scrollspy, próximo culto + contagem regressiva, calendário `.ics`, Santa Ceia, versículo do dia, FAQ, formulário e animações |
| `favicon.svg` | Ícone da aba do navegador |
| `404.html` | Página de erro personalizada (GitHub Pages) |
| `robots.txt` | Liberação para mecanismos de busca |
| `.nojekyll` | Desativa o Jekyll no GitHub Pages |
| `.gitignore` | Ignora arquivos de sistema/editor |
| `.github/workflows/deploy.yml` | Publicação automática no GitHub Pages a cada push na `main` |
| `README.md` | Este guia |

## Como abrir localmente
Dê duplo clique em `index.html` ou arraste o arquivo para o navegador.

## Publicar no GitHub Pages (automático)
1. Crie um repositório no GitHub e envie **todos os arquivos** desta pasta para a branch `main` (incluindo a pasta `.github`).
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push na `main` publica o site automaticamente. A URL aparece em **Settings → Pages** e na aba **Actions**.

### Domínio próprio com Cloudflare
1. No Cloudflare: **Add a site** → seu domínio → altere os nameservers no registrador.
2. DNS (proxy ativado):
   - `A @ → 185.199.108.153`
   - `A @ → 185.199.109.153`
   - `A @ → 185.199.110.153`
   - `A @ → 185.199.111.153`
   - `CNAME www → SEU-USUARIO.github.io`
3. Crie um arquivo `CNAME` na raiz do repositório contendo apenas o domínio (ex.: `www.suaigreja.com.br`).
4. Em **Settings → Pages → Custom domain**, informe o domínio e ative **Enforce HTTPS**.
5. No Cloudflare: SSL/TLS **Full (strict)** + **Always Use HTTPS**.

### Alternativa: Cloudflare Pages
Workers & Pages → Create → Pages → Connect to Git → selecione o repositório → framework **None**, output `/` → cada push publica com CDN global e previews por PR.

## Funcionalidades
- Contagem regressiva ao vivo até o próximo culto (domingo 08:00, quarta e sexta 19:30).
- Botão **Adicionar ao calendário** que baixa um `.ics` do próximo culto.
- Próxima **Santa Ceia** calculada automaticamente (1º domingo do mês).
- Versículo do dia com botão “Outro versículo”.
- Faixa da semana com o dia de hoje destacado.
- Ministérios com link “Quero servir” direto no WhatsApp.
- Planeje sua visita: passos, FAQ e mapa incorporado.
- Formulário com assunto, contador de caracteres e validação acessível (envio por e-mail ou WhatsApp; nenhum dado é armazenado).
- Menu mobile, scrollspy, voltar ao topo, WhatsApp flutuante, parallax e animações com `prefers-reduced-motion`.

## Como personalizar
### Contatos, endereço e horários
Procure em `index.html` por `Rua Flávio de Carvalho`, `(11) 99799-7482`, `ccsementedeabraao2014@gmail.com` e os textos de horários. Os links de WhatsApp usam `https://wa.me/5511997997482`. Se o número mudar, atualize todas as ocorrências **e** as constantes `WHATSAPP`, `EMAIL` e `ENDERECO` no início do `script.js`.

### Horários e próximo culto
Edite o array `services` no `script.js` e os textos dos cards e da faixa da semana no `index.html`. Contagem regressiva, `.ics` e Santa Ceia se recalculam sozinhos.

### Cores
No início do `style.css`, em `:root`: `--azul*` (azul do logo), `--dourado*` e `--chama` (chama), `--marrom*` (capa do livro), `--creme`/`--pergaminho` (fundos claros).

### Logo
O emblema é uma recriação vetorial em `<symbol id="emblem">`. Para usar o arquivo real: salve como `logo.png`, substitua os `<svg ...><use href="#emblem"/></svg>` por `<img src="logo.png" alt="Logo da Igreja Cristã Semente de Abraão Renovada">` e ajuste `.brand-emblem`, `.hero-emblem` e `.footer-brand img` no CSS.

### Ministérios e versículos
Cards de ministérios são editáveis no `index.html` (nome, texto e link do WhatsApp). Versículos ficam no array `verses` do `script.js`.

## Acessibilidade e SEO
Link “Pular para o conteúdo”, navegação por teclado com foco visível, rótulos ARIA, contraste ajustado, Open Graph, Schema.org (`Church`), `robots.txt`, `404.html` personalizado e estilos de impressão.