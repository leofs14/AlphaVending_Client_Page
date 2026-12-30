import type { videos } from "./videos";

/**
 * Textos enviados pela cliente. Usados nas páginas de máquina e no FAQ (mesma fonte).
 * `video`: quando o vídeo existir, `textoComVideo` substitui o final de `texto`.
 */
export interface Passo {
  id: string;
  titulo: string;
  texto: string[];
  textoComVideo?: string;
  video?: keyof typeof videos;
  ios?: string;
  android?: string;
  depois?: string;
}

export const passos: Passo[] = [
  {
    id: "antes-de-ligar",
    titulo: "O que fazer antes de ligar?",
    texto: [
      "Confira se o modelo bate com a nota fiscal e se houve avaria no transporte. Consulte o gabarito, o manual e a etiqueta elétrica do seu modelo antes de posicionar e ligar a máquina.",
      "Caso tenha detectado algum dano ou tenha alguma dúvida sobre a instalação, entre em contato com nosso time técnico.",
    ],
  },
  {
    id: "configuracao-inicial",
    titulo: "Como fazer a configuração inicial da máquina?",
    texto: ["Baixe o app Lerke Vending."],
    ios: 'na App Store, busque por "Lerke Vending".',
    android: "solicite o APK ao nosso time técnico. O app ainda não está disponível na Play Store.",
    depois: "Faça seu login no app com as credenciais recebidas do time técnico.",
  },
  {
    id: "colocar-online",
    titulo: "Como colocar a máquina online?",
    texto: ["Utilize a senha inicial enviada pelo time técnico para ativar sua máquina via Bluetooth/Wi-Fi."],
    textoComVideo: "Utilize a senha inicial enviada pelo time técnico para ativar sua máquina via Bluetooth/Wi-Fi e assista ao vídeo abaixo.",
    video: "online",
  },
  {
    id: "abastecer-e-testar",
    titulo: "Como abastecer e testar?",
    texto: ["Acesse o app."],
    textoComVideo: "Acesse o app e assista ao vídeo abaixo.",
    video: "abastecer",
  },
  {
    id: "sistema-de-pagamento",
    titulo: "Como inserir o sistema de pagamento?",
    texto: [
      "Identifique o sistema de pagamento adquirido. Confirme se ele está ativo e com conexão, e se as modalidades contratadas estão ativas.",
      "Faça uma venda de teste em cada modalidade habilitada e confira tanto a entrega do produto quanto o registro da transação.",
    ],
  },
];
