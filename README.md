# Rafaela Nunes — Digital Portfolio

Portfólio em React, TypeScript e Vite, com animações usando Framer Motion.

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite (normalmente http://localhost:5173).

## Gerar versão de publicação

```bash
npm run build
```

Os arquivos finais ficam em `dist/`.

## Personalizar o conteúdo

- `src/content.ts`: apresentação, links, tecnologias e informações dos projetos.
- `src/data/certificates.ts`: lista de certificados.
- `public/certificados/`: coloque aqui as imagens ou PDFs dos certificados.
- `public/projects/`: coloque aqui as capturas reais dos projetos.

### Capturas dos projetos

Cada página de projeto está preparada para duas imagens. Use estes nomes (ou altere os caminhos em `src/content.ts`):

- `nexo-01.jpg` e `nexo-02.jpg`
- `medcore-01.jpg` e `medcore-02.jpg`
- `lavelle-01.jpg` e `lavelle-02.jpg`
- `nosso-sp-01.jpg` e `nosso-sp-02.jpg`

Coloque os arquivos em `public/projects/`. As imagens devem ser capturas reais das interfaces.

### Certificados

Exemplo de item em `src/data/certificates.ts`:

```ts
export const certificates: Certificate[] = [
  {
    name: "Nome do certificado",
    institution: "Instituição",
    year: "2026",
    file: "/certificados/nome-do-certificado.png",
    type: "image",
  },
];
```

Para PDFs, use `type: "pdf"` e o caminho do arquivo em `public/certificados/`.

## Conhecimentos

Conteúdo em `src/Knowledge.tsx` (áreas, aplicações e relação com os projetos).

## Currículo e e-mail

PDF em `public/curriculo/`; informe o caminho em `resume` e o e-mail em `email`, ambos em `src/content.ts`.

## Acessibilidade e movimento

As animações respeitam a configuração `prefers-reduced-motion` do dispositivo. O layout é responsivo para telas menores.
