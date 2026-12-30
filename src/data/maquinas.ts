import type { ImageMetadata } from "astro";
import ap36Lite from "../assets/maquinas/ap36-lite.png";
import ap36 from "../assets/maquinas/ap36.jpg";
import ap36Touch from "../assets/maquinas/ap36-touch.png";
import ap60Lite from "../assets/maquinas/ap60-lite.jpeg";
import ap60 from "../assets/maquinas/ap60.jpg";
import ap60Touch from "../assets/maquinas/ap60-touch.png";
import guiaMolasAp36Lite from "../assets/maquinas/guia-molas-ap36-lite.jpeg";

/** Caminho do PDF dentro de public/, ex.: "/documentos/ap36-lite/manual.pdf". null = ainda não enviado. */
type Documento = string | null;

export interface LinhaMola {
  mola: string;
  mercadorias: number;
  diametro: string;
  alturaMaxima: string;
  exemplos: string;
}

export interface Maquina {
  slug: string;
  nome: string;
  foto: ImageMetadata;
  documentos: { manual: Documento; gabarito: Documento; etiquetaEletrica: Documento };
  specs: { capacidade: string; configuracao: string; tela: string; peso: string; dimensoes: string };
  guiaMolas?: { imagem: ImageMetadata; linhas: LinhaMola[] };
}

/** Iguais em todos os modelos. */
export const specsComuns = {
  tensao: "220V / 60Hz",
  temperatura: "4 °C a 25 °C",
  pagamento: "Cartão ou PIX",
};

const semDocumentos = () => ({ manual: null, gabarito: null, etiquetaEletrica: null });

export const maquinas: Maquina[] = [
  {
    slug: "ap36-lite",
    nome: "AP36 LITE",
    foto: ap36Lite,
    documentos: semDocumentos(),
    specs: { capacidade: "180 a 396 produtos", configuracao: "6 colunas / 6 bandejas", tela: '5"', peso: "210 kg", dimensoes: "2020 × 660 × 810 mm" },
    guiaMolas: {
      imagem: guiaMolasAp36Lite,
      linhas: [
        { mola: "Nº 06", mercadorias: 6, diametro: "6,5 cm", alturaMaxima: "14,5 cm", exemplos: "Bebidas em geral, como água mineral, refrigerante em lata, energético e diversas outras." },
        { mola: "Nº 07", mercadorias: 7, diametro: "5,5 cm", alturaMaxima: "14,5 cm", exemplos: "Snacks maiores, como Ruffles, Doritos e Fandangos." },
        { mola: "Nº 12", mercadorias: 12, diametro: "2,5 cm", alturaMaxima: "14,5 cm", exemplos: "Produtos estreitos, como cartas de Pokémon, Trident, balas e barrinhas de chocolate." },
      ],
    },
  },
  {
    slug: "ap36",
    nome: "AP36",
    foto: ap36,
    documentos: semDocumentos(),
    specs: { capacidade: "180 a 396 produtos", configuracao: "6 colunas / 6 bandejas", tela: '5"', peso: "220 kg", dimensoes: "2000 × 880 × 810 mm" },
  },
  {
    slug: "ap36-touch",
    nome: "AP36 TOUCH",
    foto: ap36Touch,
    documentos: semDocumentos(),
    specs: { capacidade: "180 a 396 produtos", configuracao: "6 colunas / 6 bandejas", tela: '10,1" touch', peso: "220 kg", dimensoes: "2000 × 880 × 810 mm" },
  },
  {
    slug: "ap60-lite",
    nome: "AP60 LITE",
    foto: ap60Lite,
    documentos: semDocumentos(),
    specs: { capacidade: "300 a 660 produtos", configuracao: "10 colunas / 6 bandejas", tela: '5"', peso: "250 kg", dimensoes: "2010 × 960 × 815 mm" },
  },
  {
    slug: "ap60",
    nome: "AP60",
    foto: ap60,
    documentos: semDocumentos(),
    // PENDÊNCIA: a ficha do site atual diz 5", mas a descrição cita tela touch de 10,1". Confirmar com a cliente.
    specs: { capacidade: "300 a 660 produtos", configuracao: "10 colunas / 6 bandejas", tela: '5"', peso: "255 kg", dimensoes: "2010 × 1160 × 815 mm" },
  },
  {
    slug: "ap60-touch",
    nome: "AP60 TOUCH",
    foto: ap60Touch,
    documentos: semDocumentos(),
    specs: { capacidade: "300 a 660 produtos", configuracao: "10 colunas / 6 bandejas", tela: '10,1" touch', peso: "255 kg", dimensoes: "2010 × 1160 × 815 mm" },
  },
];
