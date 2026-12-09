# CEFEB Cursos Barreira — Polo CEICB

Landing page institucional e de conversão do **CEFEB — Centro de Formação Especializado do Brasil**,
polo de **Barreira (CE)**.

Página única, estática, em HTML + CSS + JavaScript puro — sem build, sem dependências externas
(fontes servidas localmente, zero requisições a CDNs).
Desenvolvida **mobile-first** e testada para celular, tablet e desktop.

## Como rodar

```bash
# qualquer servidor estático funciona
python3 -m http.server 4173 --bind 0.0.0.0
# depois abra http://localhost:4173
```

## Estrutura

```
index.html              página completa (cabeçalho, hero, cursos, vídeos, sobre,
                        galeria, benefícios, FAQ, contato, rodapé)
assets/css/styles.css   estilos + tokens de design (cores, tipografia, espaçamentos)
assets/js/main.js       menu mobile, rolagem suave, FAQ acessível, formulário
assets/fonts/           Plus Jakarta Sans + Inter (woff2, locais)
assets/img/             logo oficial em JPG (nas cores originais, sem redesenho) + favicon
assets/video/           vídeos dos cursos (video-1.mp4 … video-3.mp4)
```

## Identidade visual

Cores extraídas da logo oficial:

| Token         | Hex       | Uso                                  |
| ------------- | --------- | ------------------------------------ |
| `--navy-800`  | `#032157` | cor principal, títulos, seções escuras |
| `--orange-500`| `#FEAE0C` | botões primários, destaques          |
| `--orange-800`| `#96590A` | textos de apoio sobre fundo claro (AA) |
| `--gray-50`   | `#F7F8FA` | áreas de respiro / seções de apoio   |

> A logo **não foi redesenhada, recolorida ou distorcida** — apenas recortada do arquivo enviado
> e convertida para JPG (`logo-cefeb.jpg`, usada no cabeçalho e no rodapé) para carregar mais rápido.
> O símbolo é usado como favicon (`favicon.png`). O PNG original fica em `assets/img/logo-cefeb.png`.

## Sobre os espaços de foto

O site **não usa fotos de outras instituições**. Onde ainda não há mídia real, existe um bloco
`.photo-slot` com fundo azul-claro, ícone e a etiqueta “Espaço para foto” — proposital e visível,
para nunca parecer imagem quebrada. Basta trocar o bloco pela `<img>` (instruções abaixo).

## Conteúdo

Todas as informações factuais do site vêm do perfil oficial
[@cefebcursosbarreira](https://www.instagram.com/cefebcursosbarreira/):

- cursos: Técnico em Enfermagem, Massoterapia, Cabeleireiro Profissional, Informática;
- qualificações: Auxiliar de Creche (120h), Cuidador de Crianças Atípicas (200h),
  Cuidador Infantil (120h), Monitor de Ônibus (120h), Auxiliar Administrativo (120h),
  Atendente de Farmácia (120h), Técnicas de Vendas (80h);
- endereço: Rua Félix Pereira, 1127 — Centro de Barreira (por trás da Igreja Matriz);
- contato publicado pela escola: Instagram oficial e WhatsApp (85) 99272-3331.

**Não foram inventados** preços, durações de cursos técnicos, horários, certificados,
estatísticas, depoimentos, resultados ou promessas de emprego. Perguntas sem resposta
confirmada usam o texto combinado: *“Fale com nossa equipe para consultar as informações atualizadas.”*

## Como trocar as imagens (1 minuto)

Todas as imagens ficam em `assets/img/` com **nomes fixos**. Para usar mídia real,
substitua o arquivo mantendo o mesmo nome — não precisa mexer em código:

| Arquivo                     | Onde aparece                 | Proporção sugerida |
| --------------------------- | ---------------------------- | ------------------ |
| `hero.jpg`                  | destaque inicial             | 4:5 (vertical)     |
| `curso-enfermagem.jpg`      | cartão Técnico em Enfermagem | 16:10              |
| `curso-massoterapia.jpg`    | cartão Massoterapia          | 16:10              |
| `curso-cabeleireiro.jpg`    | cartão Cabeleireiro          | 16:10              |
| `curso-informatica.jpg`     | cartão Informática           | 16:10              |
| `curso-cuidador.jpg`        | cartão Cuidador de Crianças  | 16:10              |
| `curso-administrativo.jpg`  | cartão Auxiliar Administrativo | 16:10            |
| `sobre.jpg`                 | seção “Sobre o CEFEB”        | 4:3                |
| `galeria-1.jpg` … `galeria-5.jpg` | galeria (5 primeiras)  | 1:1                |
| `galeria-6.jpg`             | faixa larga no fim da galeria | 4:1 (panorâmica)   |

Regras rápidas:

- **mesmo nome de arquivo** = troca imediata em todos os lugares;
- se mudar a extensão (ex.: `.png`), ajuste o `src` no `index.html` (procure por `media-img`);
- ajuste sempre o `alt` descrevendo a foto real — importante para acessibilidade;
- imagens grandes deixam a página lenta: exporte com ~1200 px no lado maior e qualidade 80–85%.

Também é possível adicionar fotos **sem** substituir as existentes: copie um
`<img class="media-img media-img--gallery" src="assets/img/galeria-3.jpg" alt="...">`
na galeria e coloque um arquivo novo em `assets/img/`.

> **Ilustrações atuais:** as imagens que estão no projeto foram criadas especialmente
> para esta página (flat illustration nas cores da marca) e **não são fotos de outra
> instituição**. A página avisa isso em texto, nos cursos e na galeria. Basta substituir
> pelos arquivos reais quando estiverem disponíveis.

## O que você precisa substituir

Os espaços de mídia estão marcados no HTML com comentários. Nenhuma foto de outra
instituição é usada: os blocos são placeholders identificados e prontos para receber mídia real.

### 1. Fotos

Procure por `photo-slot` no `index.html` e troque o bloco pela imagem:

```html
<!-- antes -->
<div class="photo-slot photo-slot--hero" role="img" aria-label="...">
  <span class="photo-slot-inner">...</span>
</div>

<!-- depois -->
<img src="assets/img/hero.jpg" alt="Aula prática no CEFEB Barreira"
     width="1200" height="1400" loading="eager" decoding="async">
```

Slots disponíveis: hero, 6 cartões de curso, sobre, 6 fotos da galeria.

### 2. Vídeos (mesma lógica das fotos)

Três vídeos já estão publicados em `assets/video/`. Para trocar por gravações reais,
**substitua os arquivos mantendo os nomes**:

| Arquivo | Cartão | Poster (imagem do play) |
| ------- | ------ | ----------------------- |
| `assets/video/video-1.mp4` | Aula de Enfermagem | `assets/img/video-1-poster.jpg` |
| `assets/video/video-2.mp4` | Prática de Massoterapia | `assets/img/video-2-poster.jpg` |
| `assets/video/video-3.mp4` | Rotina e estrutura | `assets/img/video-3-poster.jpg` |

Recomendações para os arquivos reais:

- **MP4 com H.264 + AAC**, proporção **4:5** (vertical, como os Reels) ou 9:16;
- até ~20 MB e 30–60 s — acima disso o celular demora para começar;
- o poster deve ter a mesma proporção do vídeo (720×900 funciona bem).

O `<video>` já vem com `controls`, `playsinline` e `preload="metadata"`, **sem `autoplay`**.
O script pausa os outros vídeos quando um começa e mostra um aviso com link do Instagram
se o arquivo falhar ao carregar.

> **Vídeos atuais:** são demonstrações curtas (8 s, sem áudio) geradas a partir das
> ilustrações do site — um leve movimento de zoom. Não são gravações do CEFEB e a página
> avisa isso em texto.

### 3. Formulário (integração opcional)

O formulário **não simula envio**. Sem integração configurada, ele valida os campos e
mostra um aviso orientando o contato pelo Instagram/WhatsApp oficial — sem armazenar nada.

Para ativar, em `assets/js/main.js`:

```js
var FORM_CONFIG = {
  formEndpoint: 'https://sua-api.exemplo.com/leads', // <- URL real
  formMethod: 'POST',
  menuBreakpoint: 760
};
```

O POST envia JSON:

```json
{ "nome": "...", "telefone": "...", "curso": "...", "consentimento": true,
  "origem": "https://...", "enviadoEm": "2026-12-09T12:00:00.000Z" }
```

Qualquer endpoint que responda `2xx` funciona (Supabase Edge Function, Vercel Function,
Google Apps Script, n8n, Brevo/Mailchimp etc.).

### 4. Adicionar/remover cursos

Copie um `<article class="course-card">` inteiro em `#cursos` e ajuste
título, texto, badge e `data-curso` (esse atributo pré-seleciona o curso no formulário).
Lembre-se de atualizar também as opções do `<select id="curso">`.

## Acessibilidade e performance

- HTML semântico, um único `h1`, hierarquia de títulos correta;
- link “Pular para o conteúdo”, foco visível e navegação por teclado no menu e no FAQ;
- contraste mínimo AA nos textos (inclusive sobre o azul-marinho e o laranja);
- `aria-expanded`/`aria-controls` no menu, `aria-invalid` + mensagens no formulário,
  `role="status"` no retorno do envio;
- respeito a `prefers-reduced-motion` (animações e rolagem suave desativadas);
- imagens com `width`/`height` para evitar layout shift, lazy-loading no que está abaixo da dobra;
- fontes locais com `preload` e `font-display: swap` — sem dependências externas.

## Contato oficial

- Instagram: [@cefebcursosbarreira](https://www.instagram.com/cefebcursosbarreira/)
- WhatsApp: [(85) 99272-3331](https://wa.me/5585992723331)
- Endereço: Rua Félix Pereira, 1127 — Centro, Barreira/CE (por trás da Igreja Matriz)
