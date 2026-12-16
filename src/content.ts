export type Project = {
  slug: string; number: string; name: string; category: string; year: string;
  short: string; description: string; stack: string[]; features: string[];
  url?: string; repo?: string; visual: string; note: string;
  images: string[];
};

export const projects: Project[] = [
  { slug: "nexo", number: "01", name: "Nexo", category: "Sistema de gestão acadêmica", year: "Projeto acadêmico",
    short: "Organização acadêmica em uma experiência digital.",
    description: "Uma aplicação de gestão acadêmica pensada para reunir informações e rotinas em um só ambiente. O projeto combina interface, organização de dados e recursos de gestão.",
    stack: ["React", "Vite", "Supabase"], features: ["Autenticação e perfis de usuário", "Dashboards e gestão acadêmica", "Organização de informações"],
    url: "https://sistemaprogesso.vercel.app/", visual: "nexo", images: ["/projects/nexo-01.jpg", "/projects/nexo-02.jpg"],
    note: "Projeto acadêmico." },
  { slug: "medcore", number: "02", name: "MedCore", category: "Sistema de gestão clínica", year: "Projeto acadêmico",
    short: "Uma rotina clínica traduzida em interface.",
    description: "Sistema de gestão clínica com foco na organização de pacientes, profissionais e consultas. A proposta é tornar informações e rotinas de atendimento mais claras.",
    stack: ["React", "Vite", "Tailwind CSS"], features: ["Gestão de pacientes", "Cadastro de profissionais", "Organização de consultas e dashboards"],
    url: "https://sistema-clinica-delta.vercel.app/", visual: "medcore", images: ["/projects/medcore-01.jpg", "/projects/medcore-02.jpg"],
    note: "Projeto acadêmico." },
  { slug: "lavelle", number: "03", name: "Lavelle", category: "E-commerce de moda", year: "Projeto web",
    short: "Uma experiência de moda com linguagem visual própria.",
    description: "Projeto de e-commerce de moda que explora apresentação de produtos, identidade visual e navegação em uma experiência de compra digital.",
    stack: ["HTML", "CSS", "JavaScript"], features: ["Apresentação de produtos", "Navegação de e-commerce", "Identidade visual de marca"],
    url: "https://rafaela-nuness.github.io/lavelle/", visual: "lavelle", images: ["/projects/lavelle-01.jpg", "/projects/lavelle-02.jpg"],
    note: "Projeto web." },
  { slug: "nosso-sp", number: "04", name: "Nosso SP", category: "Portal de jornalismo comunitário", year: "Projeto acadêmico em equipe",
    short: "Notícias locais, participação e comunidade.",
    description: "Portal colaborativo de notícias comunitárias voltado aos bairros de São Paulo. A proposta aproxima leitores e produção jornalística local em um ambiente digital com diferentes perfis de acesso.",
    stack: ["Django", "Python", "Supabase", "PostgreSQL"], features: ["Publicação e organização de notícias", "Perfis de leitor, jornalista e administrador", "Comentários e moderação", "Recursos de interação comunitária"],
    repo: "https://github.com/rafaela-nuness/nosso_sp1", visual: "nosso", images: ["/projects/nosso-sp-01.jpg", "/projects/nosso-sp-02.jpg"],
    note: "Projeto desenvolvido em equipe." }
];

export const profile = {
  name: "Rafaela Nunes", role: "Desenvolvimento web · Interfaces · Tecnologia",
  intro: "Estudante de Desenvolvimento de Sistemas no SENAI, com interesse em web e interfaces.",
  about: "Sou estudante de Desenvolvimento de Sistemas no SENAI e tenho interesse em desenvolvimento web, front-end e criação de interfaces. Gosto de explorar a conexão entre tecnologia, organização e design para transformar ideias em projetos funcionais.",
  education: "Desenvolvimento de Sistemas — SENAI", 
  // E-mail profissional: preencha aqui e o botão "Entre em contato" passa a abrir o e-mail (vazio = LinkedIn).
  email: "",
  // Currículo: coloque o PDF em public/curriculo/ e informe o caminho, ex.: "/curriculo/curriculo.pdf".
  resume: "",
  linkedin: "https://www.linkedin.com/in/rafaela-nunes-18679834a/",
  github: "https://github.com/rafaela-nuness"
};

export const tools = [
  { group: "Design", items: ["Figma"] },
  { group: "Fundamentos web", items: ["HTML", "CSS", "JavaScript"] },
  { group: "Bibliotecas e frameworks", items: ["React", "Node.js", "Vite", "Tailwind CSS"] },
  { group: "Dados e integração", items: ["SQL", "Supabase", "PostgreSQL"] },
  { group: "Outras tecnologias dos projetos", items: ["Python", "Django"] }
];
