# AGENTS.md

Orientações para agentes de IA que trabalham neste repositório.

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) feito para o curso [curso.dev](https://curso.dev), desenvolvido com o apoio de agentes de IA.

## Stack

- **Next.js** usando o **App Router** (pasta `app/`, sem `pages/`)
- **React**
- JavaScript puro (`.js`), sem TypeScript
- Gerenciador de pacotes: **npm**

## Comandos

```bash
npm install     # instala dependências
npm run dev     # servidor de desenvolvimento (next dev)
npm run build   # build de produção (next build)
npm run start   # sobe o build de produção (next start)
```

## Convenções

- Idioma do conteúdo, da interface e das mensagens de commit: **português (pt-BR)**.
- Mensagens de commit no imperativo/presente e descritivas (ex.: "Adiciona página de cadastro de usuários").
- Componentes de página como funções `export default`, seguindo as convenções do App Router.
