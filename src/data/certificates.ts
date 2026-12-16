/**
 * Adicione seus certificados aqui.
 * Coloque imagens ou PDFs em public/certificados/ e informe o caminho em `file`.
 * Exemplo: { name: "Nome do certificado", institution: "Instituição", year: "2026", file: "/certificados/nome.png", type: "image" }
 */
export type Certificate = { name: string; institution?: string; year?: string; file: string; type: "image" | "pdf" };
export const certificates: Certificate[] = [];
