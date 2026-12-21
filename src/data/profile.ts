import type { Education, Experience, Principle, SkillGroup, SocialLink } from './types'

/**
 * Conteúdo do portfólio. Tudo aqui vem do perfil do LinkedIn, do perfil
 * profissional e do plano de posicionamento: não acrescente números ou
 * cargos que não possam ser comprovados.
 */

export const person = {
  name: 'Higor Nóbrega',
  role: 'Desenvolvedor Front-end React e TypeScript',
  location: 'Patos – PB, Brasil',
  availability: 'Aberto a oportunidades remotas',
  /** Início da atuação profissional contínua (UNIFIP, junho de 2021). */
  careerStart: new Date(2021, 5, 1),
  resumeUrl:
    'https://docs.google.com/document/d/1Cnxni_Kh7KDWa2a_xmQUPnYlrqmvxCSBZkXkA79Q2kc/edit?usp=sharing',
  siteUrl: 'https://higornobrega.github.io/',
  repositoryUrl: 'https://github.com/higornobrega/higornobrega.github.io',
} as const

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'E-mail',
    href: 'mailto:higorst.nobrega@gmail.com',
    display: 'higorst.nobrega@gmail.com',
  },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/higornobrega/' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/higornobrega' },
]

export const whatsapp: SocialLink = {
  id: 'whatsapp',
  label: 'WhatsApp',
  href: 'https://api.whatsapp.com/send?phone=5584999508731',
  display: '(84) 99950-8731',
}

/** Parágrafos do "Sobre mim". `{anos}` é trocado pelo tempo de carreira calculado. */
export const about: string[] = [
  'Sou desenvolvedor de software há mais de {anos} anos, com foco em front-end React para sistemas institucionais complexos.',
  'No Tribunal de Justiça de Goiás, pela residência em TI da UFG, desenvolvo funcionalidades do Projudi em React e TypeScript: telas de processos, audiências e planejamento, rotas, permissões e integração com contratos de API, em um monorepo compartilhado entre times. Também atuei no PROAD Mobile, em Flutter, participando da refatoração para Clean Architecture/MVVM e da ampliação dos testes automatizados.',
  'Na UNIFIP, trabalho com sistemas acadêmicos em Python, Django e DRF e na remodelagem de telas legadas para um design system com Design Tokens e Light/Dark Mode. A experiência no back-end me dá autonomia para resolver problemas entre front-end, API e ambiente.',
  'Curso a pós-graduação em Desenvolvimento Full Stack no IF Sudeste MG, com conclusão prevista em 2027. Antes, presidi a empresa júnior Byte Seridó Jr.',
]

export const experiences: Experience[] = [
  {
    organization: 'Tribunal de Justiça do Estado de Goiás',
    location: 'Goiânia – GO',
    roles: [{ title: 'Residente em Tecnologia da Informação (UFG)', period: 'jan 2025 – atual' }],
    blocks: [
      {
        title: 'Projudi — web (React e TypeScript)',
        items: [
          'Desenvolvimento de funcionalidades de processos, audiências, magistrados, planejamento e atividades.',
          'Implementação de rotas, permissões e integração com contratos de API REST, acompanhando mudanças do back-end em monorepo.',
          'Diagnóstico de inconsistências entre front-end, respostas de API e ambientes de execução.',
        ],
      },
      {
        title: 'PROAD Mobile (Flutter e Dart)',
        items: [
          'Funcionalidades de autenticação, consulta pública, biometria, assinatura e distribuição em lote.',
          'Refatoração para Clean Architecture e MVVM, com ampliação dos testes automatizados.',
        ],
      },
    ],
  },
  {
    organization: 'UNIFIP — Centro Universitário de Patos',
    location: 'Patos – PB',
    roles: [{ title: 'Programador de Sistemas', period: 'jun 2021 – atual' }],
    blocks: [
      {
        title: 'Desenvolvimento full stack de sistemas acadêmicos e institucionais',
        items: [
          'Front-end: remodelagem de telas legadas para o padrão visual atual, com Design Tokens, Light/Dark Mode e documentação de componentes; interfaces com React, JavaScript, HTML, CSS e Bootstrap.',
          'Back-end: APIs REST com Python, Django e Django REST Framework, com PostgreSQL e MySQL.',
          'Diploma Digital: integrações e fluxos conforme os requisitos do MEC, com validação de XML.',
          'Implantação e manutenção em Docker e servidores Linux.',
        ],
      },
    ],
  },
  {
    organization: 'Byte Seridó Jr. — Empresa Júnior da UFRN/CERES',
    location: 'Caicó – RN',
    roles: [
      {
        title: 'Diretor de Projetos',
        period: 'jun 2021 – jul 2022',
      },
      {
        title: 'Diretor Vice-Presidente',
        period: 'jul 2020 – jun 2021',
        summary:
          'Acompanhei a execução dos projetos e a qualidade dos serviços e conduzi melhorias nos processos internos.',
      },
      {
        title: 'Diretor Presidente',
        period: 'jun 2019 – jul 2020',
        summary:
          'Coordenei a diretoria executiva, representei a empresa junto a clientes e parceiros e decidi, com a Diretoria de Projetos, quais serviços aceitar.',
      },
    ],
  },
]

export const education: Education[] = [
  {
    institution: 'Instituto Federal do Sudeste de Minas Gerais (EAD)',
    course: 'Pós-graduação Lato Sensu em Desenvolvimento Full Stack',
    period: 'fev 2026 – ago 2027 · em andamento',
  },
  {
    institution: 'Universidade Federal de Goiás (UFG)',
    course: 'Residência em Tecnologia da Informação, com atuação no TJGO',
    period: '2025 – 2027 · em andamento',
  },
  {
    institution: 'Universidade Federal do Rio Grande do Norte (UFRN) — CERES, Caicó',
    course: 'Bacharelado em Sistemas de Informação',
    period: '2017 – 2023',
    note: 'TCC: Aplicativo utilizado para subsidiar o projeto de pesquisa Cesta Básica de Caicó, com app em React Native, versão web em Next.js e API em Fastify, tudo em TypeScript.',
  },
]

export const skillsIntro =
  'Tecnologias que uso no trabalho, agrupadas pelo papel que têm nos sistemas que desenvolvo.'

export const skills: SkillGroup[] = [
  {
    title: 'Front-end',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Vite'],
    context: 'React e TypeScript no Projudi; React, JavaScript e Bootstrap nos sistemas da UNIFIP.',
  },
  {
    title: 'Design systems',
    items: ['Design Tokens', 'Light/Dark Mode', 'Documentação de componentes'],
    context: 'Remodelagem das telas legadas da UNIFIP para um padrão visual único.',
  },
  {
    title: 'Back-end e dados',
    items: ['Python', 'Django', 'Django REST Framework', 'APIs REST', 'PostgreSQL', 'MySQL'],
  },
  {
    title: 'Mobile',
    items: ['Flutter', 'Dart', 'Provider', 'React Native'],
  },
  {
    title: 'Arquitetura e qualidade',
    items: ['Clean Architecture', 'MVVM', 'Testes automatizados', 'Refatoração de código legado'],
  },
  {
    title: 'Infraestrutura e ferramentas',
    items: ['Docker', 'Linux', 'Git', 'Monorepo'],
  },
]

export const principles: Principle[] = [
  {
    text: 'Sistema real tem legado, permissões e vários times no mesmo repositório. É nesse cenário que gosto de entregar.',
    pillar: 'Sistemas reais e complexos',
  },
  {
    text: 'Interface boa é a que continua fácil de mudar: componentes pequenos, tokens de design e decisões documentadas.',
    pillar: 'Qualidade e arquitetura',
  },
  {
    text: 'Front-end que entende o back-end negocia melhor os contratos de API e resolve o problema onde ele está.',
    pillar: 'Visão ponta a ponta',
  },
  {
    text: 'Acessibilidade não é etapa final: teclado, foco e contraste entram desde o primeiro componente.',
    pillar: 'Qualidade e arquitetura',
  },
]
