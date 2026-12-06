# Clone de Programação e Criação de Sites — Ponto Novel

Clone criado em 06/12/2026 para estudar programação e criação de sites,
a serviço do projeto Ponto Novel do Nicolas. Nada foi publicado fora do
workspace, nenhuma conta foi criada, nenhum domínio ou hospedagem foi comprado.

## 1. Plano de estudos

Ordem de aprendizado (foco no que o projeto precisa):

### Etapa 1 — HTML (semana 1)
O que aprender: estrutura de uma página (`html`, `head`, `body`),
títulos, parágrafos, listas, links, imagens, botões, formulários básicos
e tags semânticas (`header`, `main`, `section`, `footer`).
- Recursos gratuitos: MDN Web Docs (HTML), W3Schools, freeCodeCamp
  (Responsive Web Design), curso em vídeo "HTML5 e CSS3" do Curso em Vídeo.
- Exercício prático: recriar a página de um produto da Ponto Novel só com HTML.

### Etapa 2 — CSS (semana 2)
O que aprender: seletores, cores, fontes, espaçamento (margin/padding),
caixas (box model), layout com Flexbox e Grid, responsividade
(`@media`, mobile-first) e estados (`:hover`).
- Recursos gratuitos: MDN Web Docs (CSS), CSS Diner (jogo de seletores),
  Flexbox Froggy, Grid Garden, freeCodeCamp.
- Exercício prático: estilizar a página da Etapa 1 com a paleta da marca
  (verde escuro, dourado, creme) e deixá-la legível no celular.

### Etapa 3 — JavaScript básico (semana 3)
O que aprender: variáveis, funções, condições (`if/else`), eventos
(`click`), manipular o DOM (`querySelector`, `addEventListener`),
rolagem suave e abrir/fechar elementos (ex.: FAQ).
- Recursos gratuitos: MDN Web Docs (JavaScript), JavaScript.info,
  freeCodeCamp (JavaScript Algorithms and Data Structures), Curso em Vídeo.
- Exercício prático: adicionar rolagem suave e um FAQ que abre e fecha
  no site da Ponto Novel (já feito no `script.js` deste projeto).

### Etapa 4 — Publicar um site simples (semana 4)
O que aprender: o que é hospedagem e domínio, como subir arquivos
(HTML/CSS/JS), como funciona o HTTPS, e como ligar o site aos links
de checkout da Kiwify e aos perfis do TikTok e do Instagram.
- Opções gratuitas para praticar: GitHub Pages, Netlify Drop, Vercel.
  (Nenhuma foi usada neste projeto — publicação só com aprovação do Nicolas.)
- Exercício prático: publicar uma cópia de teste do site e conferir
  no celular se os botões de compra abrem o checkout certo.

### Etapa 5 — Próximos passos (depois do básico)
- Formulário de contato / captura de e-mail para a isca gratuita.
- Página de links da bio como site próprio (substituir agregadores).
- Noções de SEO básico (título, descrição, velocidade) e de acessibilidade.
- Git e GitHub para guardar versões do site.
- Depois: um pouco de Python ou Node para automações simples do projeto.

## 2. Primeiro projeto prático — site de vendas Ponto Novel

Arquivos criados em `workspace/lancamento-produtos-digitais/site/`:

- [index.html](sandbox://workspace/lancamento-produtos-digitais/site/index.html) — página completa: hero, combo em destaque, 4 produtos avulsos, como funciona, FAQ e rodapé.
- [styles.css](sandbox://workspace/lancamento-produtos-digitais/site/styles.css) — paleta da marca (verde/dourado/creme), layout responsivo mobile-first, grade de produtos em 1 coluna no celular e 2 colunas no desktop.
- [script.js](sandbox://workspace/lancamento-produtos-digitais/site/script.js) — rolagem suave do menu e registro de cliques nos botões de compra (só no console, sem enviar dados).

Produtos e links de checkout (exatamente os da Kiwify, conferidos):
- Combo Completo — R$ 97 — https://pay.kiwify.com.br/IrSShVs
- Planilha MEI — R$ 47 — https://pay.kiwify.com.br/TZyMBKb
- E-book — R$ 29,90 — https://pay.kiwify.com.br/nAQOHzo
- Planner 30 dias — R$ 27 — https://pay.kiwify.com.br/cjpKgl6
- Pack de Templates — R$ 37 — https://pay.kiwify.com.br/bDD4A54

Perfis ligados no rodapé: TikTok @ponto.novel e Instagram @gui_fernadesj.
O site não promete renda: o rodapé dos produtos diz que a planilha não
substitui contador e que os produtos ensinam rotina e atendimento, sem
garantir vendas. Pagamento: Pix, cartão ou boleto; garantia de 7 dias.

## 3. O que estudei e aprendi (neste projeto)

- HTML semântico: `header`/`main`/`section`/`footer`, `details`/`summary`
  para o FAQ sem JavaScript, e `target="_blank" rel="noopener"` nos links
  externos de checkout.
- CSS: box model, Flexbox no topo, Grid nos cards, media query em 640px,
  variáveis de cor aplicadas de forma consistente à paleta da marca.
- JavaScript: `querySelectorAll` + `addEventListener` para rolagem suave
  e para registrar cliques nos botões de compra.
- Boas práticas: meta viewport para celular, descrição da página (SEO
  básico), textos curtos e um único objetivo por seção (comprar o combo
  ou um produto avulso).

## 4. Verificação

- Arquivos criados e listados em `workspace/lancamento-produtos-digitais/site/`.
- Links de checkout conferidos no HTML: 5 links `pay.kiwify.com.br`,
  um por produto, iguais aos informados na tarefa.
- O site não foi publicado em domínio externo e não depende de nenhuma
  conta, domínio ou hospedagem.

## 5. Próximos passos de estudo

1. Nicolas aprova o site e escolhe onde publicar (GitHub Pages, Netlify
   ou Vercel — todos gratuitos para este caso).
2. Adicionar a isca gratuita (checklist em PDF) como captura na página.
3. Estudar formulários e Git/GitHub (Etapa 5 do plano).
4. Criar a página de links da bio como versão enxuta deste site.
