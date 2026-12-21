import { person } from './profile'
import type { Project } from './types'

const INTERNAL_NOTE =
  'Código, telas e dados são internos da instituição. Aqui descrevo só o problema, as decisões e a minha atuação.'

export const projectsIntro =
  'Estudos de caso do meu trabalho e projetos autorais. Os trabalhos institucionais aparecem sem código, telas ou dados internos.'

export const projects: Project[] = [
  {
    id: 'projudi',
    title: 'Projudi — TJGO',
    category: 'React · TypeScript · Estudo de caso',
    icon: 'scale',
    accent: '#11abb0',
    context:
      'Sistema de processo judicial eletrônico do Tribunal de Justiça de Goiás.',
    contributions: [
      'Funcionalidades de processos, audiências, magistrados, planejamento e atividades.',
      'Implementação de rotas e permissões.',
      'Integração com contratos de API REST, acompanhando as mudanças do back-end.',
      'Diagnóstico de inconsistências entre o front-end, as respostas da API e os ambientes de execução.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'APIs REST', 'Git'],
    note: INTERNAL_NOTE,
  },
  {
    id: 'design-system-unifip',
    title: 'Design system — UNIFIP',
    category: 'Design Tokens · Temas · Estudo de caso',
    icon: 'palette',
    accent: '#8e5bd0',
    context:
      'Sistemas acadêmicos com telas legadas que precisavam seguir o padrão visual atual da instituição.',
    contributions: [
      'Remodelagem das telas legadas para o padrão visual atual.',
      'Organização do visual em Design Tokens.',
      'Temas Light e Dark Mode.',
      'Documentação dos componentes para reuso.',
    ],
    stack: ['Design Tokens', 'Light/Dark Mode', 'CSS', 'Documentação de componentes'],
    note: INTERNAL_NOTE,
  },
  {
    id: 'portfolio',
    title: 'Este portfólio',
    category: 'React · TypeScript · Projeto autoral',
    icon: 'code',
    accent: '#e0731f',
    context:
      'Reescrita do meu site pessoal, que era HTML estático com jQuery, mantendo o visual original e trazendo as práticas que uso no dia a dia.',
    contributions: [
      'Componentes pequenos em React e TypeScript estrito, com o conteúdo separado em dados tipados.',
      'Design tokens em CSS e paleta ajustada para contraste WCAG 2.2 AA.',
      'Navegação por teclado, link para pular ao conteúdo, modal nativo e carrossel com botão de pausa que respeita a preferência de movimento reduzido.',
      'Testes com Vitest, Testing Library e axe-core; lint, checagem de tipos e deploy no GitHub Pages pelo GitHub Actions.',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'CSS Modules',
      'Vitest',
      'Testing Library',
      'GitHub Actions',
    ],
    links: [{ label: 'Código no GitHub', href: person.repositoryUrl }],
  },
  {
    id: 'proad-mobile',
    title: 'PROAD Mobile — TJGO',
    category: 'Flutter · Arquitetura · Estudo de caso',
    icon: 'mobile',
    accent: '#3b7dd8',
    context:
      'Aplicativo institucional do Tribunal com fluxos de autenticação, consulta pública, biometria, assinatura e distribuição e recebimento em lote.',
    contributions: [
      'Desenvolvimento e correção de funcionalidades, incluindo seleção de data, agenda e listagem de processos.',
      'Participação na refatoração arquitetural.',
      'Ampliação dos testes automatizados.',
    ],
    stack: ['Flutter', 'Dart', 'Provider', 'Clean Architecture', 'MVVM', 'Testes automatizados'],
    note: INTERNAL_NOTE,
  },
  {
    id: 'diploma-digital',
    title: 'Diploma Digital — UNIFIP',
    category: 'Django · Integrações · Estudo de caso',
    icon: 'certificate',
    accent: '#2f9e6b',
    context:
      'Emissão de diplomas digitais seguindo as especificações do MEC, com documentos XML que precisam ser validados e assinados digitalmente.',
    contributions: [
      'Integrações e fluxos conforme os requisitos do MEC.',
      'Validação das estruturas XML contra os XSDs oficiais.',
      'Integrações relacionadas à assinatura e à validação digital dos documentos.',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'XML/XSD', 'Docker'],
    note: INTERNAL_NOTE,
  },
  {
    id: 'tcc-cesta-basica',
    title: 'e-Cesta Básica — TCC',
    category: 'React Native · Next.js · TypeScript · TCC',
    icon: 'basket',
    accent: '#d04f6f',
    context:
      'Trabalho de conclusão do Bacharelado em Sistemas de Informação (UFRN/CERES): aplicativo utilizado para subsidiar o projeto de pesquisa Cesta Básica de Caicó.',
    contributions: [
      'Organização do projeto em três partes: aplicativo mobile, versão web e API.',
      'Aplicativo em React Native com Expo e NativeBase; versão web em Next.js.',
      'API em Fastify com Prisma, partindo do cadastro de supermercados, e diagrama do banco gerado a partir do schema.',
      'Tudo escrito em TypeScript.',
    ],
    stack: ['React Native', 'Expo', 'Next.js', 'Fastify', 'Prisma', 'TypeScript'],
    links: [{ label: 'Código no GitHub', href: 'https://github.com/higornobrega/e_cesta_basica' }],
  },
]
