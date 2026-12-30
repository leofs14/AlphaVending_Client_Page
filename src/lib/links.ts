const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefixa caminhos internos com o base do site (necessário no GitHub Pages). */
export const url = (caminho: string) => base + caminho;

/** Link do WhatsApp da Alpha com a mensagem já preenchida. */
export const whatsapp = (mensagem: string) =>
  "https://alphavend.com.br/whatsapp.php?msg=" + encodeURIComponent(mensagem);

/** Mensagem padrão de suporte; sem modelo fora das páginas de máquina. */
export const msgSuporte = (modelo?: string) =>
  `Olá! Preciso de suporte técnico com a minha máquina${modelo ? " " + modelo : ""}.`;

export const msgSolicitar = (item: string, modelo?: string) =>
  `Olá! Gostaria de solicitar ${item}${modelo ? ` da minha máquina ${modelo}` : ""}.`;
