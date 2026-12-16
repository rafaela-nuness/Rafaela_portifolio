import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { profile } from "./content";

export default function Resume() {
  const file = profile.resume;
  return <main className="resume-page"><section className="certificates-hero section-pad">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> VOLTAR AO PORTFÓLIO</Link>
    <h1>Currículo</h1>
    <div className="resume-actions">
      {file ? <><a className="resume-button" href={file} download><Download size={16}/> Baixar PDF</a><a href={file} target="_blank" rel="noreferrer">Abrir em nova aba <ArrowUpRight size={15}/></a></>
        : <button className="resume-button" disabled><Download size={16}/> Baixar PDF</button>}
    </div>
    <div className="resume-view">{file ? <iframe src={file} title={`Currículo de ${profile.name}`}/> : <p>Documento ainda não adicionado.</p>}</div>
  </section></main>;
}
