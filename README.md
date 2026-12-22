# higornobrega.github.io

Portfólio de **Higor Nóbrega**, desenvolvedor front-end React e TypeScript.
Publicado em <https://higornobrega.github.io/>.

O site era HTML estático com jQuery (tema Ceevee, de 2020). Esta versão foi
reescrita em React e TypeScript mantendo o visual original: banner em tela
cheia, seção "Sobre" escura, currículo em duas colunas, grade de projetos com
modal e citações sobre foto.

## Como rodar

Requer Node 22 (veja `.nvmrc`).

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm test           # testes (Vitest + Testing Library + axe-core)
npm run lint       # oxlint, incluindo regras de acessibilidade (jsx-a11y)
npm run typecheck  # TypeScript estrito
npm run build      # build de produção em dist/
npm run preview    # serve o build localmente
```

## Onde mudar o conteúdo

Todo o texto fica em `src/data/`, separado dos componentes:

| Arquivo                | Conteúdo                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------ |
| `src/data/profile.ts`  | Dados pessoais, links, "Sobre mim", experiência, formação, competências e princípios |
| `src/data/projects.ts` | Projetos e estudos de caso exibidos na grade e no modal                              |
| `src/data/types.ts`    | Tipos de todo o conteúdo                                                             |

O tempo de carreira ("mais de N anos") é calculado a partir de
`person.careerStart`, então não fica desatualizado.

## Decisões

- **Vite + React + TypeScript estrito**, sem roteador: é uma página única
  com âncoras, e um roteador só acrescentaria peso.
- **CSS Modules + design tokens** (`src/styles/tokens.css`): a paleta e a
  tipografia são as do tema original. Alguns tons foram ajustados para
  atingir contraste WCAG 2.2 AA; cada ajuste está comentado no arquivo.
- **Sem jQuery e sem plugins**: o menu que some no meio do banner, a seção
  ativa no menu (IntersectionObserver), o modal (`<dialog>` nativo) e o
  carrossel foram reescritos como componentes e hooks pequenos.
- **Acessibilidade**: link para pular ao conteúdo, navegação por teclado,
  `aria-current` no menu, foco gerenciado no modal, carrossel com botão de
  pausa que não gira sozinho quando o sistema pede menos movimento.
- **Desempenho**: imagens em WebP com versão menor para telas pequenas,
  fontes auto-hospedadas só com o subconjunto latino, ícones importados
  individualmente.
- **Trabalhos institucionais** (TJGO, UNIFIP) aparecem como estudos de caso,
  sem código, telas ou dados internos.

## Deploy

O workflow `.github/workflows/ci-deploy.yml` roda formatação, lint, tipos,
testes e build em todo push e pull request. Em push na `master`, publica
`dist/` no GitHub Pages.

Para funcionar, em **Settings → Pages → Build and deployment → Source**,
escolha **GitHub Actions**.
