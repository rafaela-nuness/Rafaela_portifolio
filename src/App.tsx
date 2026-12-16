import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ExternalLink } from "lucide-react";
import { Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { profile, projects, tools } from "./content";
import { certificates } from "./data/certificates";
import { Atmosphere, OpenProject, useOpenProject, ease } from "./motion";
import type { Shot } from "./motion";
import Signature from "./Signature";
import Resume from "./Resume";
import Knowledge, { KnowledgePreview, applied } from "./Knowledge";

const fadeUp = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: .8, ease: [0.22, 1, .36, 1] } } };

/* Ligadura RN: a perna do R é também a diagonal do N. */
function Monogram({ light = false }: { light?: boolean }) {
  return <span className={`monogram ${light ? "monogram-light" : ""}`} aria-hidden="true">
    <svg viewBox="0 0 64 64"><path d="M5 8h12v48h5v1.8H5V56h5V9.8H5z"/><path d="M17 8h10c18 0 17 26-1 26h-9v-2h8c11 0 11-22 0-22h-8z"/><path className="mono-leg" d="M22 33h9l23 24.8h-8z"/><path d="M46 8h13v1.8h-5v48h-2v-48h-6z"/></svg>
  </span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  const links = [{ label: "Sobre", href: "/#sobre" }, { label: "Projetos", href: "/#projetos" }, { label: "Conhecimentos", href: "/conhecimentos" }, { label: "Processo", href: "/#processo" }, { label: "Certificados", href: "/certificados" }, { label: "Currículo", href: "/curriculo" }, { label: "Contato", href: "/#contato" }];
  return <>
    <header className="site-header"><Link to="/" className="brand-lockup" aria-label="Rafaela Nunes — início"><Monogram/><span>RAFAELA NUNES</span></Link>
      
      <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu size={21}/></button>
      <nav className="desktop-nav">{links.map(l => <Link key={l.label} to={l.href}>{l.label}</Link>)}</nav>
    </header>
    <AnimatePresence>{open && <motion.div className="menu-overlay" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .65, ease }}>
      <div className="menu-top"><Link to="/" className="brand-lockup"><Monogram light/><span>RAFAELA NUNES</span></Link><button onClick={() => setOpen(false)} aria-label="Fechar menu"><X/></button></div>
      <div className="menu-links">{links.map((l,i) => <motion.div key={l.label} initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 + i*.075 }}><Link to={l.href} onClick={() => setOpen(false)}>{l.label}<ArrowUpRight/></Link></motion.div>)}</div>
      <p className="menu-foot">DESENVOLVIMENTO WEB · INTERFACES · TECNOLOGIA</p>
    </motion.div>}</AnimatePresence>
  </>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label"><span>{children}</span><i/></div>;
}

function ProjectArtwork({ visual, compact = false }: { visual: string; compact?: boolean }) {
  const labels: Record<string, string> = { nexo: "NEXO / ACADEMIC", medcore: "MEDCORE / CLINIC", lavelle: "LAVELLE / ATELIER", nosso: "NOSSO SP / LOCAL PRESS" };
  return <div className={`project-art art-${visual} ${compact ? "compact" : ""}`}>
    <div className="art-top"><span>RN — SELECTED WORK</span><span>© 2026</span></div>
    {visual === "nexo" && <><div className="nexo-orbit orbit-one"/><div className="nexo-orbit orbit-two"/><div className="nexo-core">n.</div><div className="art-giant">nexo</div></>}
    {visual === "medcore" && <><div className="med-cross">+</div><div className="med-lines"><i/><i/><i/><i/></div><div className="art-giant">MED<br/>CORE</div></>}
    {visual === "lavelle" && <><div className="lavelle-sun"/><div className="lavelle-frame"/><div className="art-giant">L A<br/>V E L L E</div><span className="lavelle-caption">FORM / TEXTURE / STYLE</span></>}
    {visual === "nosso" && <><div className="news-stamp">SP<br/>011</div><div className="news-rule"/><div className="art-giant">NOSSO<br/><em>SP.</em></div><span className="news-caption">JORNALISMO DE BAIRRO</span></>}
    <div className="art-bottom"><span>{labels[visual]}</span><span>↗</span></div>
  </div>;
}

function Home() {
  const reduce = useReducedMotion();
  const openProject = useOpenProject();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, .22], [0, reduce ? 0 : 105]);
  const driftL = useTransform(scrollYProgress, [0, .2], [0, reduce ? 0 : -90]);
  const driftR = useTransform(scrollYProgress, [0, .2], [0, reduce ? 0 : 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, .2], [1, .35]);
  return <main>
    <section className="hero" id="top">
      <div className="hero-mark"><Monogram/></div>
      <motion.div className="hero-title-wrap" style={{ y: heroY, opacity: heroOpacity }}>
        <motion.p className="hero-kicker" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7 }}>DESENVOLVIMENTO WEB <span>／</span> INTERFACES</motion.p>
        <h1 aria-label="Rafaela Nunes"><span className="mask"><motion.span className="hero-name-line" style={{ x: driftL }} initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ delay: .5, duration: 1, ease }}>RAFAELA</motion.span></span><motion.span className="hero-serif" style={{ x: driftR }} initial={reduce ? false : { opacity: 0, clipPath: "inset(0 100% 0 0)" }} animate={{ opacity: 1, clipPath: "inset(-20% -10% -20% -10%)" }} transition={{ delay: .9, duration: 1.1, ease }}><span className="follow">Nunes<span className="hero-period">.</span></span></motion.span></h1>
        <div className="hero-subline"><p>{profile.intro}</p><a href="#sobre" className="round-link" aria-label="Rolar para sobre"><ArrowDown/></a></div>
      </motion.div>
      <div className="hero-bottom"><span>SÃO PAULO, BRASIL</span><span>SCROLL PARA EXPLORAR ↓</span></div>
    </section>

    <section className="about-section section-pad" id="sobre">
      <SectionLabel>SOBRE</SectionLabel>
      <div className="about-grid"><motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>Sobre<br/><em>mim.</em></motion.h2>
        <div className="about-copy"><p className="lead">{profile.about}</p><div className="about-detail"><span>FORMAÇÃO</span><strong>{profile.education}</strong></div><div className="about-detail"><span>OBJETIVO</span><strong>Oportunidades como Jovem Aprendiz em tecnologia e projetos freelance de desenvolvimento web.</strong></div><div className="about-detail"><span>INTERESSES</span><strong>Web · Front-end · Interfaces · Design</strong></div><Link to="/curriculo" className="resume-link">Ver currículo <ArrowUpRight size={14}/></Link></div>
      </div>
    </section>

    <section className="projects-section section-pad" id="projetos"><SectionLabel>PROJETOS</SectionLabel>
      <div className="projects-heading"><h2>Projetos<br/><em>selecionados.</em></h2></div>
      <div className="project-list">{projects.map((p) => <Link to={`/projetos/${p.slug}`} onClick={e => openProject(e, p.slug, p.visual)} data-cursor="abrir" className={`project-row project-row-${p.visual}`} key={p.slug}><div className="project-row-art"><ProjectArtwork visual={p.visual} compact/></div><div className="project-row-info"><span>{p.category}</span><h3>{p.name}</h3><p>{p.short}</p><b>EXPLORAR PROJETO <ArrowUpRight size={15}/></b></div><span className="project-arrow"><ArrowUpRight/></span></Link>)}</div>
    </section>

    <section className="section-pad" id="conhecimentos"><SectionLabel>CONHECIMENTOS</SectionLabel><KnowledgePreview/></section>

    <section className="process-section section-pad" id="processo"><SectionLabel>PROCESSO</SectionLabel>
      <div className="process-heading"><h2>Como<br/><em>trabalho.</em></h2></div>
      <div className="process-grid">{[{n:"01",t:"Pesquisa",d:"Entender o contexto, o problema e para quem a solução está sendo pensada."},{n:"02",t:"Estrutura",d:"Organizar informações, funcionalidades e caminhos de navegação."},{n:"03",t:"Construção",d:"Transformar a estrutura em interface e funcionalidades com código."},{n:"04",t:"Refinamento",d:"Testar, revisar detalhes e melhorar a experiência sempre que possível."}].map((s,i)=><motion.article className="process-step" key={s.n} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i*.08 }}><h3>{s.t}</h3><p>{s.d}</p><i/></motion.article>)}</div>
    </section>

    <section className="tools-section section-pad" id="ferramentas"><SectionLabel>FERRAMENTAS</SectionLabel><div className="tools-intro"><h2>Tecnologias<br/><em>e ferramentas.</em></h2></div>
      <div className="tool-groups">{tools.map((g,i)=><div className="tool-group" key={g.group}><h3>{g.group}</h3><div>{g.items.map(item=><span className="tool-chip" key={item}>{item}</span>)}</div></div>)}</div>
    </section>

    <section className="trajectory-section section-pad"><SectionLabel>FORMAÇÃO</SectionLabel><div className="trajectory-layout"><h2>Formação<br/><em>atual.</em></h2><div><div className="timeline"><div className="timeline-item"><span>FORMAÇÃO</span><strong>Desenvolvimento de Sistemas</strong><small>SENAI · EM ANDAMENTO</small></div><div className="timeline-item"><span>PROJETOS</span><strong>Nexo, MedCore, Lavelle e Nosso SP</strong><small>ACADÊMICOS E WEB</small></div></div></div></div></section>

    <section className="contact-section section-pad" id="contato"><SectionLabel>CONTATO</SectionLabel><div className="contact-inner"><h2>Tem uma ideia<br/><em>em mente?</em></h2><p className="contact-lead">Vamos conversar sobre como transformá-la em um projeto.</p><div className="contact-actions"><a className="contact-main" href={profile.email ? `mailto:${profile.email}` : profile.linkedin} {...(profile.email ? {} : { target: "_blank", rel: "noreferrer" })}><Mail size={17}/> Entre em contato <ArrowUpRight size={15}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={15}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ArrowUpRight size={15}/></a></div><p className="contact-edit-note">CONTATO PROFISSIONAL · SÃO PAULO, BRASIL</p></div></section>
    <Footer/>
  </main>;
}

function ProjectDetail() {
  const { slug } = useParams(); const project = projects.find(p => p.slug === slug); const openProject = useOpenProject();
  const reduce = useReducedMotion(); const { scrollY } = useScroll();
  const inset = useTransform(scrollY, [0, 420], reduce ? ["inset(0% 0%)", "inset(0% 0%)"] : ["inset(0% 7%)", "inset(0% 0%)"]);
  const [loaded, setLoaded] = useState<string[]>([]);
  if (!project) return <main className="not-found"><h1>Projeto não encontrado.</h1><Link to="/">Voltar ao início ↗</Link></main>;
  const idx = projects.findIndex(p => p.slug === slug); const next = projects[(idx+1)%projects.length];
  return <main className={`detail-page detail-${project.visual}`}><section className="detail-hero section-pad"><Link to="/#projetos" className="back-link"><ArrowLeft size={16}/> TODOS OS PROJETOS</Link><div className="detail-meta"><span>PROJETO</span><span>{project.year}</span></div><h1 className="layered" data-ghost={project.name}><motion.b initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ delay: .35, duration: .9, ease }}>{project.name}<span>.</span></motion.b></h1><p className="detail-category">{project.category}</p><motion.div className="detail-art-wrap" style={{ clipPath: inset }}><ProjectArtwork visual={project.visual}/></motion.div></section>
    <section className="detail-overview section-pad"><SectionLabel>VISÃO GERAL</SectionLabel><div className="detail-overview-grid"><h2>Sobre o<br/><em>projeto.</em></h2><div><p className="lead">{project.description}</p><p className="detail-note">{project.note}</p></div></div></section>
    <section className="section-pad applied-strip"><h2>Conhecimentos neste projeto</h2><p>{applied[project.visual].join(", ")}</p><Link to="/conhecimentos">Ver conhecimentos <ArrowUpRight size={15}/></Link></section>
    <Signature key={project.slug} visual={project.visual}/>
    <section className="detail-content section-pad"><SectionLabel>CONSTRUÇÃO</SectionLabel><div className="detail-columns"><div><span className="eyebrow">FUNCIONALIDADES / ESCOPO</span><ul className="feature-list">{project.features.map((f,i)=><li key={f}>{f}</li>)}</ul></div><div><span className="eyebrow">TECNOLOGIAS</span><div className="detail-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><span className="eyebrow link-eyebrow">ACESSO</span><div className="detail-links">{project.url && <a href={project.url} target="_blank" rel="noreferrer">VISITAR PROJETO <ArrowUpRight size={16}/></a>}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer">VER REPOSITÓRIO <Github size={16}/></a>}</div></div></div></section>
    <section className={`image-placeholder-section section-pad ${import.meta.env.PROD && !project.images.some(x => loaded.includes(x)) ? "is-hidden" : ""}`}><SectionLabel>REGISTROS DO PROJETO</SectionLabel>{import.meta.env.DEV && <p className="gallery-intro">Guia local: adicione as capturas em public/projects/.</p>}<div className="placeholder-grid">{project.images.map((src,i)=><div className="screenshot-frame" key={src}><img src={src} alt={`Captura de tela ${i+1} de ${project.name}`} onLoad={()=>setLoaded(l=>[...l,src])} onError={e=>{e.currentTarget.style.display="none";}}/>{import.meta.env.DEV && <div className="screenshot-empty"><span>CAPTURA 0{i+1}</span><strong>Espaço reservado para uma tela real</strong><small>{src}</small></div>}</div>)}</div></section>
    <section className="next-project section-pad"><span>PRÓXIMO PROJETO</span><button data-cursor="próximo" onClick={e=>openProject(e, next.slug, next.visual)}><small>{next.category}</small><strong>{next.name}<ArrowUpRight/></strong></button></section><Footer/></main>;
}

function Certificates() {
  const [selected,setSelected] = useState<string | null>(null);
  return <main className="certificates-page"><section className="certificates-hero section-pad"><Link to="/" className="back-link"><ArrowLeft size={16}/> VOLTAR AO PORTFÓLIO</Link><h1>Certifi<wbr/>cados<em>.</em></h1><p className="certificates-intro">Cursos e formações.</p></section>
    <section className="certificate-wall section-pad"><SectionLabel>MURAL DE CERTIFICADOS</SectionLabel>{certificates.length ? <div className="certificate-grid">{certificates.map((c,i)=><button className="certificate-card" key={`${c.name}-${i}`} onClick={()=>setSelected(c.file)}><div className="certificate-preview">{c.type === "image" ? <img src={c.file} alt={c.name}/> : <div className="pdf-preview"><span>PDF</span><ExternalLink/></div>}</div><div className="certificate-caption"><div><strong>{c.name}</strong><small>{[c.institution,c.year].filter(Boolean).join(" · ")}</small></div><ArrowUpRight size={17}/></div></button>)}</div> : <div className="certificate-empty"><Monogram/><h2>Nenhum certificado<br/><em>adicionado ainda.</em></h2>{import.meta.env.DEV && <p>Guia local: cadastre em <code>src/data/certificates.ts</code> e coloque os arquivos em <code>public/certificados/</code>.</p>}</div>}</section>
    <Footer/>{selected && <div className="certificate-lightbox" onClick={()=>setSelected(null)}><button aria-label="Fechar visualização" onClick={()=>setSelected(null)}><X/></button>{selected.toLowerCase().endsWith(".pdf") ? <iframe src={selected} title="Visualização do certificado"/> : <img src={selected} alt="Certificado ampliado"/>}</div>}</main>;
}

function Footer() {
  return <footer className="footer"><Link to="/" className="footer-brand"><Monogram light/><span>RAFAELA NUNES</span></Link><p>DESENVOLVIMENTO WEB<br/>E INTERFACES.</p><div className="footer-links"><Link to="/#sobre">SOBRE</Link><Link to="/#projetos">PROJETOS</Link><Link to="/conhecimentos">CONHECIMENTOS</Link><Link to="/certificados">CERTIFICADOS</Link><Link to="/curriculo">CURRÍCULO</Link></div><div className="footer-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div><span className="copyright">© 2026 RAFAELA NUNES</span><a className="back-top" href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"})}}>VOLTAR AO TOPO ↑</a></footer>;
}

const curtain = {
  enter: (skip: boolean) => ({ y: skip ? "-101%" : "0%" }),
  shown: { y: "-101%", transition: { delay: .25, duration: .7, ease } },
  leave: (skip: boolean) => skip ? { y: "-101%", transition: { duration: 0 } } : { y: ["101%", "0%"], transition: { duration: .55, ease } }
};

export default function App() {
  const location = useLocation(); const navigate = useNavigate(); const reduce = !!useReducedMotion();
  const [shot, setShot] = useState<Shot | null>(null);
  const skip = reduce || !!shot;
  const name = projects.find(p => location.pathname.endsWith(`/${p.slug}`))?.name ?? (location.pathname === "/certificados" ? "Certificados" : location.pathname === "/curriculo" ? "Currículo" : location.pathname === "/conhecimentos" ? "Conhecimentos" : "Rafaela Nunes");
  const toHash = () => { const el = location.hash && document.querySelector(location.hash); if (el) el.scrollIntoView(); return !!el; };
  useEffect(() => { toHash(); }, [location.key]);
  const openProject = (e: MouseEvent<HTMLElement>, slug: string, visual: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || reduce) { if (e.currentTarget.tagName !== "A") navigate(`/projetos/${slug}`); return; }
    e.preventDefault();
    const el = e.currentTarget.querySelector(".project-row-art") ?? e.currentTarget;
    setShot({ slug, visual, rect: el.getBoundingClientRect() });
  };
  return <OpenProject.Provider value={openProject}><Atmosphere path={location.pathname}/><Header/>
    <AnimatePresence mode="wait" custom={skip} onExitComplete={() => setTimeout(() => { if (!toHash()) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); })}>
      <motion.div key={location.pathname} initial="enter" animate="shown" exit="leave">
        <motion.div className="curtain" custom={skip} variants={curtain} aria-hidden="true"><Monogram light/><span>{name}</span></motion.div>
        <Routes location={location}><Route path="/" element={<Home/>}/><Route path="/projetos/:slug" element={<ProjectDetail/>}/><Route path="/conhecimentos" element={<><Knowledge/><Footer/></>}/><Route path="/curriculo" element={<><Resume/><Footer/></>}/><Route path="/certificados" element={<Certificates/>}/><Route path="*" element={<main className="not-found"><h1>Esta página não existe.</h1><Link to="/">Voltar ao início ↗</Link></main>}/></Routes>
      </motion.div>
    </AnimatePresence>
    <AnimatePresence>{shot && <motion.div key="shot" className="shot" initial={{ top: shot.rect.top, left: shot.rect.left, width: shot.rect.width, height: shot.rect.height }} animate={{ top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }} exit={{ opacity: 0, transition: { duration: .55 } }} transition={{ duration: .75, ease }} onAnimationComplete={def => { if (typeof def === "object" && "top" in def) { navigate(`/projetos/${shot.slug}`); setTimeout(() => setShot(null), 450); } }}><ProjectArtwork visual={shot.visual}/></motion.div>}</AnimatePresence>
  </OpenProject.Provider>;
}
