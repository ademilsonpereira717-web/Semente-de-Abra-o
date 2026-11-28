# Igreja Cristã Semente de Abraão Renovada — Site

Site institucional estático (HTML, CSS e JavaScript), responsivo, acessível e sem dependências de servidor. Pronto para GitHub Pages e Cloudflare.

## Estrutura
| Arquivo | Função |
| --- | --- |
| `index.html` | Conteúdo, estrutura, redes sociais, emblema SVG de reserva e dados estruturados (Schema.org `Church`) |
| `style.css` | Paleta do logo + cores das redes, tipografia, layout, animações e responsividade |
| `script.js` | Carregamento do logo real, menu, scrollspy, próximo culto + contagem regressiva, calendário `.ics`, Santa Ceia, versículo do dia, FAQ, formulário e animações |
| `logo.png` | **Logo real da igreja** (topo, hero e rodapé) — veja abaixo |
| `favicon.svg` | Ícone da aba do navegador |
| `404.html` | Página de erro personalizada (GitHub Pages) |
| `robots.txt` | Liberação para mecanismos de busca |
| `.nojekyll` | Desativa o Jekyll no GitHub Pages |
| `.gitignore` | Ignora arquivos de sistema/editor |
| `.github/workflows/deploy.yml` | Publicação automática no GitHub Pages a cada push na `main` |
| `README.md` | Este guia |

## Logo real (topo, hero e rodapé)
1. Salve a imagem nítida do logo da igreja na raiz do projeto com o nome **`logo.png`**.
   (Também são aceitos `logo.jpg`, `logo.jpeg` ou `logo.webp` — o site procura automaticamente nesta ordem.)
2. Pronto: o cabeçalho, a imagem grande do hero e o rodapé passam a usar a imagem real.
3. Se o arquivo não existir, o site mostra sozinho o emblema vetorial de reserva — nunca aparece imagem quebrada.
4. Tamanhos controlados no `style.css`: `.brand-emblem` (topo), `.hero-emblem` (hero), `.footer-emblem` (rodapé).

## Redes sociais (YouTube, Instagram, Facebook e WhatsApp)
Os botões estão na seção **Redes** (`#redes`) e nos ícones do rodapé.
Para apontar para os perfis oficiais da igreja, troque o `href` de cada botão:
- **YouTube:** substitua o link de busca por `https://www.youtube.com/@SEU-CANAL`
- **Instagram:** substitua por `https://www.instagram.com/SEU-PERFIL/`
- **Facebook:** substitua por `https://www.facebook.com/SUA-PAGINA`
- **WhatsApp:** já configurado com `(11) 99799-7482`.
Cada rede aparece duas vezes (card da seção Redes + ícone do rodapé); atualize as duas ocorrências.
Enquanto os links oficiais não forem colados, os botões abrem a busca da plataforma pelo nome da igreja, para que nenhum botão fique sem destino.

## Como abrir localmente
Dê duplo clique em `index.html` ou arraste o arquivo para o navegador.

## Publicar no GitHub Pages (automático)
1. Crie um repositório e envie **todos os arquivos** (incluindo `logo.png` e a pasta `.github`) para a branch `main`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push na `main` publica o site. A URL aparece em **Settings → Pages** e na aba **Actions**.

### Domínio próprio com Cloudflare
1. Cloudflare: **Add a site** → seu domínio → altere os nameservers no registrador.
2. DNS (proxy ativado): `A @ → 185.199.108.153 / 109.153 / 110.153 / 111.153` e `CNAME www → SEU-USUARIO.github.io`.
3. Arquivo `CNAME` na raiz do repo com o domínio; em **Settings → Pages → Custom domain**, informe o domínio e ative **Enforce HTTPS**.
4. Cloudflare: SSL/TLS **Full (strict)** + **Always Use HTTPS**.

### Alternativa: Cloudflare Pages
Workers & Pages → Create → Pages → Connect to Git → selecione o repositório → framework **None**, output `/`.

## Funcionalidades
- Logo real no topo, hero e rodapé, com reserva vetorial automática.
- Seção de redes sociais com YouTube, Instagram, Facebook e WhatsApp (cores oficiais de cada rede).
- Contagem regressiva ao vivo até o próximo culto (domingo 08:00, quarta e sexta 19:30).
- Botão **Adicionar ao calendário** (`.ics`).
- Próxima **Santa Ceia** calculada automaticamente (1º domingo do mês).
- Versículo do dia, faixa da semana com o dia de hoje destacado.
- Ministérios com link “Quero servir” no WhatsApp.
- Planeje sua visita: passos, FAQ e mapa incorporado.
- Formulário com assunto, contador de caracteres e validação acessível (e-mail ou WhatsApp; nada é armazenado).
- Menu mobile, scrollspy, voltar ao topo, WhatsApp flutuante, parallax e `prefers-reduced-motion`.

## Como personalizar
### Contatos, endereço e horários
Procure em `index.html` por `Rua Flávio de Carvalho`, `(11) 99799-7482`, `ccsementedeabraao2014@gmail.com` e os textos de horários. Se o número mudar, atualize também `WHATSAPP`, `EMAIL` e `ENDERECO` no início do `script.js`.

### Horários e próximo culto
Edite o array `services` no `script.js` e os textos dos cards e da faixa da semana no `index.html`.

### Cores
No início do `style.css`, em `:root`: `--azul*`, `--dourado*`, `--chama`, `--marrom*`, `--creme`/`--pergaminho` e as cores das redes (`--yt`, `--ig`, `--fb`, `--wa`).

### Ministérios e versículos
Cards de ministérios editáveis no `index.html`; versículos no array `verses` do `script.js`.

## Acessibilidade e SEO
Link “Pular para o conteúdo”, navegação por teclado com foco visível, rótulos ARIA, contraste ajustado, Open Graph (com `logo.png`), Schema.org (`Church`), `robots.txt`, `404.html` e estilos de impressão.