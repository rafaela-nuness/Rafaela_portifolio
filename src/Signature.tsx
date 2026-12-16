import { useState } from "react";

/* Cada projeto se apresenta à sua maneira, usando apenas o escopo descrito em content.ts. */
const data: Record<string, { title: string; items: [string, string][] }> = {
  nexo: { title: "Funcionalidades", items: [["Perfis", "Autenticação e perfis de usuário."], ["Dashboards", "Dashboards e gestão acadêmica."], ["Informações", "Dados e rotinas organizados em um só ambiente."]] },
  medcore: { title: "Funcionalidades", items: [["Pacientes", "Gestão de pacientes."], ["Profissionais", "Cadastro de profissionais."], ["Consultas", "Organização de consultas e dashboards."]] },
  lavelle: { title: "Funcionalidades", items: [["Produto", "Apresentação de produtos."], ["Percurso", "Navegação de e-commerce."], ["Marca", "Identidade visual de marca."]] },
  nosso: { title: "Perfis de acesso", items: [["Leitor", "Um dos três perfis de acesso do portal."], ["Jornalista", "O perfil ligado à produção jornalística local."], ["Administrador", "O perfil de administração do portal."]] }
};

export default function Signature({ visual }: { visual: string }) {
  const [i, setI] = useState(0);
  const d = data[visual];
  if (!d) return null;
  return <section className={`signature sig-${visual} section-pad`}>
    <h2>{d.title}</h2>
    <div className="sig-tabs">{d.items.map(([name], n) => <button key={name} aria-pressed={n === i} onClick={() => setI(n)}>{name}</button>)}</div>
    <div className="sig-stage" aria-live="polite"><strong key={i}>{d.items[i][0]}</strong><p>{d.items[i][1]}</p></div>
  </section>;
}
