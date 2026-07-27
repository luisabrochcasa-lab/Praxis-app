import type { Protocolo } from "@/types/content";

// Dados temporários no formato da tabela `Protocolos` do Airtable.
// Remover assim que AIRTABLE_API_KEY e AIRTABLE_BASE_ID estiverem configurados.
export const mockProtocolos: Protocolo[] = [
  {
    id: "rec_protocolo_pcr",
    titulo: "Parada Cardiorrespiratória — Suporte Avançado",
    categoriaClinica: "Reanimação",
    resumo:
      "Sequência de ações para PCR em adulto: compressões, via aérea, ritmo e drogas conforme algoritmo.",
    conteudo: "",
    fonteReferencia: "AHA Guidelines 2020",
    status: "Publicado",
    ultimaAtualizacao: "2026-06-12",
    tags: ["reanimação", "avançado"],
  },
  {
    id: "rec_protocolo_sepse",
    titulo: "Sepse e Choque Séptico — Primeira Hora",
    categoriaClinica: "Infectologia",
    resumo:
      "Reconhecimento precoce, coleta de lactato e culturas, antibioticoterapia e reposição volêmica na primeira hora.",
    conteudo: "",
    fonteReferencia: "Surviving Sepsis Campaign 2021",
    status: "Publicado",
    ultimaAtualizacao: "2026-05-30",
    tags: ["sepse", "choque", "antibiótico"],
  },
  {
    id: "rec_protocolo_iam",
    titulo: "Infarto Agudo do Miocárdio com Supra de ST",
    categoriaClinica: "Cardiologia",
    resumo:
      "Critérios diagnósticos, tempo porta-balão e conduta inicial no IAMCSST.",
    conteudo: "",
    fonteReferencia: "Diretriz SBC 2023",
    status: "Publicado",
    ultimaAtualizacao: "2026-04-18",
    tags: ["cardiologia", "iam", "ecg"],
  },
  {
    id: "rec_protocolo_avc",
    titulo: "AVC Isquêmico — Janela de Trombólise",
    categoriaClinica: "Neurologia",
    resumo:
      "Escala NIHSS, critérios de elegibilidade e conduta na janela de trombólise.",
    conteudo: "",
    fonteReferencia: "Diretriz SBDCV 2022",
    status: "Rascunho",
    ultimaAtualizacao: "2026-03-02",
    tags: ["neurologia", "avc"],
  },
];
