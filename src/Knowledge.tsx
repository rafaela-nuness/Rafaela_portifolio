import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "./content";
import { useOpenProject } from "./motion";

export const areas = [
  { id: "design", name: "Design e prototipação", items: ["Figma", "UI/UX Design", "Teoria das cores", "Protótipos de baixa e alta fidelidade"] },
  { id: "dados", name: "Banco de dados", items: ["SQL", "PostgreSQL", "Supabase", "CRUD", "Relacionamentos entre tabelas"] },
  { id: "metodos", name: "Metodologias e organização", items: ["Metodologias ágeis", "Scrum", "Kanban", "Trabalho em equipe", "Divisão de tarefas"] }
];

const builds = [
  ["Sites institucionais", "Páginas responsivas com HTML, CSS, JavaScript ou React."],
  ["Interfaces", "Telas e navegação, do layout ao front-end."],
  ["Protótipos", "Baixa e alta fidelidade no Figma."],
  ["Sistemas com cadastros", "Criar, consultar, editar e excluir registros."],
  ["Aplicações com banco de dados", "Integração com Supabase e PostgreSQL."]
];

/* Só o que é compatível com o escopo de cada projeto em content.ts. */
export const applied: Record<string, string[]> = {
  nexo: ["UI e navegação", "Supabase", "Perfis de usuário", "Dashboards"],
  medcore: ["UI e navegação", "Cadastros", "Dashboards"],
  lavelle: ["UI e navegação", "Identidade visual", "Front-end sem framework"],
  nosso: ["PostgreSQL", "Supabase", "Perfis de acesso", "Trabalho em equipe"]
};

export function KnowledgePreview() {
  return <div className="know-preview">{areas.map(a => <Link key={a.id} to={`/conhecimentos#${a.id}`}><h3>{a.name}</h3><p>{a.items.join(", ")}</p><ArrowUpRight/></Link>)}</div>;
}

const swatches = [["Tinta", "#171717"], ["Vinho", "#702c3b"], ["Terracota", "#c45b42"], ["Areia", "#d8cfc1"], ["Papel", "#f2eee6"]];
const lum = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((t, c, i) => t + c * [.2126, .7152, .0722][i], 0);
const contrast = (h: string) => { const [a, b] = [lum(h), lum("#f2eee6")].sort((x, y) => y - x); return ((a + .05) / (b + .05)).toFixed(1).replace(".", ","); };

function DesignDemo() {
  const [high, setHigh] = useState(false);
  return <div className="know-demo demo-design">
    <figure><figcaption>Paleta deste portfólio, com o contraste sobre o papel</figcaption>
      <div className="swatches">{swatches.map(([n, c]) => <span key={n}><i style={{ background: c }}/>{n}<code>{c}</code>{n !== "Papel" && <small>{contrast(c)}:1</small>}</span>)}</div></figure>
    <figure><figcaption>Exemplo de protótipo</figcaption>
      <div className="toggle">{["Baixa fidelidade", "Alta fidelidade"].map((t, i) => <button key={t} aria-pressed={high === !!i} onClick={() => setHigh(!!i)}>{t}</button>)}</div>
      <div className={`wire ${high ? "high" : ""}`}><b>{high && "Cadastro"}</b><i>{high && "Nome"}</i><i>{high && "E-mail"}</i><u>{high && "Salvar"}</u></div></figure>
  </div>;
}

const tables = [["perfis", "id PK", "nome", "papel"], ["noticias", "id PK", "autor_id FK → perfis.id", "titulo"], ["comentarios", "id PK", "noticia_id FK → noticias.id", "autor_id FK → perfis.id"]];
const queries: Record<string, string> = {
  Criar: "INSERT INTO noticias (autor_id, titulo)\nVALUES (1, 'Feira no bairro');",
  Consultar: "SELECT n.titulo, p.nome\nFROM noticias n\nJOIN perfis p ON p.id = n.autor_id;",
  Atualizar: "UPDATE noticias\nSET titulo = 'Feira adiada'\nWHERE id = 1;",
  Excluir: "DELETE FROM comentarios\nWHERE id = 1;"
};

function DataDemo() {
  const [q, setQ] = useState("Consultar");
  return <div className="know-demo demo-data">
    <figure><figcaption>Exemplo de modelagem: um perfil escreve várias notícias, e cada notícia recebe vários comentários</figcaption>
      <div className="tables">{tables.map(([name, ...cols]) => <div key={name}><strong>{name}</strong>{cols.map(c => <code key={c}>{c}</code>)}</div>)}</div></figure>
    <figure><figcaption>CRUD em SQL</figcaption>
      <div className="toggle">{Object.keys(queries).map(k => <button key={k} aria-pressed={q === k} onClick={() => setQ(k)}>{k}</button>)}</div>
      <pre><code>{queries[q]}</code></pre></figure>
  </div>;
}

const columns = ["A fazer", "Em andamento", "Concluído"];
function KanbanDemo() {
  const [tasks, setTasks] = useState([["Levantar requisitos", 2], ["Prototipar telas", 1], ["Modelar tabelas", 1], ["Implementar cadastro", 0], ["Testar fluxo", 0]] as [string, number][]);
  return <div className="know-demo"><figure><figcaption>Exemplo de quadro. Clique em uma tarefa para avançar.</figcaption>
    <div className="kanban">{columns.map((c, col) => <div key={c}><h3>{c}</h3>{tasks.map(([t, at], i) => at === col && <button key={t} onClick={() => setTasks(tasks.map((x, n) => n === i ? [x[0], (x[1] + 1) % 3] : x))}>{t}</button>)}</div>)}</div></figure></div>;
}

export default function Knowledge() {
  const open = useOpenProject();
  const demos = [<DesignDemo/>, <DataDemo/>, <KanbanDemo/>];
  return <main className="know-page">
    <section className="certificates-hero section-pad"><Link to="/" className="back-link"><ArrowLeft size={16}/> VOLTAR AO PORTFÓLIO</Link><h1>Conheci<wbr/>mentos<em>.</em></h1>
      <nav className="know-index">{areas.map(a => <Link key={a.id} to={`#${a.id}`}>{a.name}</Link>)}</nav></section>
    {areas.map((a, i) => <section className={`know-area section-pad area-${a.id}`} id={a.id} key={a.id}><div><h2>{a.name}</h2><ul>{a.items.map(x => <li key={x}>{x}</li>)}</ul></div>{demos[i]}</section>)}
    <section className="section-pad"><h2 className="know-title">O que posso desenvolver</h2><dl className="builds">{builds.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
    <section className="section-pad area-projects"><h2 className="know-title">Nos projetos</h2>{projects.map(p => <Link className="applied" key={p.slug} to={`/projetos/${p.slug}`} data-cursor="abrir" onClick={e => open(e, p.slug, p.visual)}><h3>{p.name}</h3><p>{applied[p.visual].join(", ")}</p><small>{p.stack.join(", ")}</small><ArrowUpRight/></Link>)}</section>
  </main>;
}
