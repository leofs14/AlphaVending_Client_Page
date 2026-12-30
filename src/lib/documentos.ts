import type { Maquina } from "../data/maquinas";
import { url, whatsapp, msgSolicitar } from "./links";

const tipos = [
  { chave: "manual", nome: "Manual", artigo: "o manual" },
  { chave: "gabarito", nome: "Gabarito", artigo: "o gabarito" },
  { chave: "etiquetaEletrica", nome: "Etiqueta elétrica", artigo: "a etiqueta elétrica" },
] as const;

/** Documento enviado: abre o PDF. Documento null: pede ao time técnico pelo WhatsApp (nunca link quebrado). */
export const documentosDa = (m: Maquina) =>
  tipos.map((t) => {
    const arquivo = m.documentos[t.chave];
    return arquivo
      ? { nome: t.nome, disponivel: true, href: url(arquivo), texto: t.nome }
      : { nome: t.nome, disponivel: false, href: whatsapp(msgSolicitar(t.artigo, m.nome)), texto: `Solicitar ${t.artigo.split(" ").slice(1).join(" ")} ao time técnico` };
  });
