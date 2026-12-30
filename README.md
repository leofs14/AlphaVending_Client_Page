# Portal do Cliente Alpha Vending

Site de pós-venda para quem já comprou uma máquina Alpha/Lerke: manual, gabarito, etiqueta elétrica, primeiros passos, especificações e contato com o time técnico.

**Prévia online (GitHub Pages):** https://leofs14.github.io/AlphaVending_Client_Page/

Feito com Astro, TypeScript e Tailwind CSS. Gera um site 100% estático na pasta `dist/`, que pode ser publicado em qualquer hospedagem.

## Como rodar

Precisa do Node.js 22 ou mais novo.

```sh
npm install
npm run dev       # abre em http://localhost:4321
npm run build     # verifica os tipos e gera dist/
npm run preview   # serve o dist/ localmente
```

## Como publicar

- **GitHub Pages (prévia):** cada push na branch `main` publica sozinho, pelo workflow `.github/workflows/pages.yml`.
- **Hospedagem definitiva:** rode `npm run build` e envie o conteúdo da pasta `dist/` para o servidor.
- **Endereço do site:** fica em um único lugar, o `astro.config.mjs`. O valor provisório é `https://portal.alphavend.com.br`. Se o portal ficar em uma subpasta, ajuste também o `BASE`.

## Como adicionar um PDF (manual, gabarito ou etiqueta elétrica)

1. Coloque o arquivo em `public/documentos/<modelo>/`, por exemplo `public/documentos/ap36-lite/manual.pdf`.
2. Em `src/data/maquinas.ts`, na máquina certa, troque o `null` pelo caminho:
   ```ts
   documentos: { manual: "/documentos/ap36-lite/manual.pdf", gabarito: null, etiquetaEletrica: null },
   ```
   Hoje as seis máquinas usam `semDocumentos()`; troque por um objeto como o acima.
3. Pronto. O botão "Solicitar manual ao time técnico" vira "Manual" e passa a abrir o PDF em nova aba.

## Como adicionar um vídeo

Os vídeos são do YouTube e servem para todas as máquinas. Em `src/data/videos.ts`, troque o `null` pelo ID do vídeo (o trecho depois de `v=` no link):

```ts
export const videos = { online: "ID_DO_VIDEO", abastecer: null };
```

O aviso "Vídeo em breve" some, e a frase "assista ao vídeo abaixo" aparece sozinha. O vídeo só carrega depois do clique.

## Como adicionar uma máquina nova

1. Coloque a foto em `src/assets/maquinas/`.
2. Em `src/data/maquinas.ts`, importe a foto e acrescente um item à lista `maquinas`, com `slug`, `nome`, `foto`, `documentos` e `specs`.
3. A página `/maquinas/<slug>`, o card da página inicial, o rodapé e a página 404 são atualizados sozinhos.

## Onde fica cada conteúdo

| O quê | Arquivo |
| --- | --- |
| Máquinas, especificações, documentos, guia de molas | `src/data/maquinas.ts` |
| Primeiros passos (também usados no FAQ) | `src/data/primeiros-passos.ts` |
| Perguntas "Sobre a máquina" | `src/data/faq.ts` |
| Telefones, e-mail, endereço, redes | `src/data/contatos.ts` |
| Vídeos | `src/data/videos.ts` |
| Mensagens do WhatsApp | `src/lib/links.ts` |

O que ainda depende da cliente está em [PENDENCIAS.md](PENDENCIAS.md).
