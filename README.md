# Portfólio · Douglas Henrique

Portfólio front-end desenvolvido em **React** com **Vite** e **CSS Modules**, reunindo os principais projetos que construí ao longo do curso, minhas habilidades e formas de contato.

🔗 **Acesse online:** https://yyunkprod0244-gif.github.io/portfolio/

---

## ✨ Funcionalidades

- **Início** com resumo profissional e uma cena 3D interativa que acompanha o ponteiro
- **Sobre Mim** com apresentação, foto e informações de contato
- **Projetos** com filtro por categoria e janela de detalhes contendo galeria de imagens, descrição, destaques técnicos, tecnologias e links
- **Habilidades** agrupadas por área, mostrando em quantos projetos cada tecnologia foi usada
- **Contato** com formulário validado (abre o app de e-mail do visitante com a mensagem pronta) e links para redes profissionais
- Navegação fixa que destaca a seção visível (*scroll spy*) e menu hambúrguer no mobile
- Tema **claro/escuro** salvo no navegador
- Site **bilíngue (português/inglês)** com botão PT/EN no cabeçalho; na primeira visita usa o idioma do navegador e depois lembra a escolha
- Layout **responsivo** (mobile e desktop) e cuidados de acessibilidade: foco visível, navegação por teclado, modal com foco preso e `prefers-reduced-motion`

## 🛠️ Tecnologias

| Área | Ferramentas |
| --- | --- |
| Base | React 19, Vite |
| Estilização | CSS Modules + variáveis CSS (design tokens) |
| Estado e lógica | Context API, hooks customizados, `useMemo`, `useCallback`, `React.memo` |
| Qualidade | ESLint |
| Deploy | GitHub Actions + GitHub Pages |

## ▶️ Como rodar localmente

Pré-requisito: **Node.js 20+**.

```bash
# 1. Clone o repositório
git clone https://github.com/yyunkprod0244-gif/portfolio.git
cd portfolio

# 2. Instale as dependências
npm install

# 3. Rode em modo de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`.

Outros comandos:

```bash
npm run build    # gera a versão de produção em /dist
npm run preview  # serve o build localmente
npm run lint     # verifica o código com ESLint
```

## 🚀 Deploy

O deploy é automático: a cada `push` na branch `main`, o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda o lint, gera o build e publica no **GitHub Pages**.

Para ativar no seu repositório (uma vez só): **Settings → Pages → Source: GitHub Actions**.

> O `vite.config.js` usa `base: './'`, então o mesmo build também funciona na Vercel ou na Netlify (comando `npm run build`, pasta `dist`).

## 📁 Estrutura de pastas

```
src/
├── components/
│   ├── layout/        # Header (navegação) e Footer
│   ├── sections/      # Hero, About, Projects, Skills, Contact — uma pasta por seção
│   ├── projects/      # ProjectCard, ProjectDetail (galeria) e ProjectFilter
│   └── ui/            # Peças reutilizáveis: Button, Section, Modal, Tag, Avatar, Icon, Reveal, ThemeToggle
├── context/           # ThemeContext (tema claro/escuro) e LanguageContext (PT/EN)
├── hooks/             # useTheme, useLanguage, useActiveSection, useTilt, useInView, useContactForm
├── data/              # Conteúdo do portfólio: perfil, projetos, habilidades, navegação ({ pt, en })
├── i18n/              # Textos fixos da interface em português e inglês
├── styles/            # global.css: reset e tokens de design
├── App.jsx
└── main.jsx
public/
└── projetos/          # Imagens dos projetos (capa + tela de detalhe)
```

Cada componente fica em sua própria pasta, junto com o seu `.module.css`.
Todo o conteúdo vive em `src/data/` — para adicionar um projeto ou trocar um texto, basta editar esses arquivos, sem mexer nos componentes.

## 💼 Projetos apresentados

| Projeto | Descrição | Tecnologias | Repositório |
| --- | --- | --- | --- |
| **Torre Atlas** *(em desenvolvimento)* | Empresa de criação de sites desenhada como uma torre 3D de 9 andares, tocada por agentes de IA, com assistente de voz, estúdio de vídeo e publicação nas redes. | Three.js, Node.js, JavaScript, Claude API, FFmpeg | [atlas-torre](https://github.com/yyunkprod0244-gif/atlas-torre) |
| **Pauta** | Todo List com estado global via Context API, hook customizado e memoização para evitar re-renderizações. | React, Context API, Hooks, useMemo | [todo-react-avancado](https://github.com/yyunkprod0244-gif/todo-react-avancado) |
| **Comanda** | Sistema de pedidos dividido em micro frontends (Container, Cardápio e Pedido) carregados em runtime e conversando por eventos globais. | Next.js, Webpack Module Federation | [comanda-micro-frontends](https://github.com/yyunkprod0244-gif/comanda-micro-frontends) |
| **Cometa** | App de metas com pipeline de CI/CD que roda lint, testes e build a cada push e publica automaticamente. | Vite, React, GitHub Actions, GitHub Pages | [cometa-metas](https://github.com/yyunkprod0244-gif/cometa-metas) |
| **Nébula** | Lista de tarefas em Next.js 15 (App Router) com Server e Client Components, coberta por testes unitários. | Next.js 15, TypeScript, Jest, Testing Library | [nebula-tarefas](https://github.com/yyunkprod0244-gif/nebula-tarefas) |
| **Nova Dimensão Web** | Landing page de agência refatorada com BEM e convertida para SASS modular com partials, variáveis e mixins. | SASS, BEM, HTML, CSS, JavaScript | [nova-dimensao-web](https://github.com/yyunkprod0244-gif/nova-dimensao-web) |
| **Estilo Livre** | Site de barbearia em Bootstrap, depois otimizado com base em relatórios do Lighthouse (antes e depois). | Bootstrap, Lighthouse, WebP/AVIF | [barbearia-performance](https://github.com/yyunkprod0244-gif/barbearia-performance) |

## ✏️ Como personalizar

- **Dados pessoais, e-mail e LinkedIn:** `src/data/perfil.js`
- **Projetos e links:** `src/data/projetos.js`
- **Imagens dos projetos:** substitua os arquivos em `public/projetos/` (pode trocar por capturas de tela `.png`/`.webp`, basta ajustar o caminho em `projetos.js`)
- **Cores e fontes:** tokens no topo de `src/styles/global.css`

---

© 2026 Douglas Henrique
