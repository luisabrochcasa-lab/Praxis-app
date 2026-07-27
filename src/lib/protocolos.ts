import { fetchPublishedRecords, isAirtableConfigured } from "@/lib/airtable";
import { mockProtocolos } from "@/data/mock-protocolos";
import type { Protocolo } from "@/types/content";

type ProtocoloFields = {
  Título: string;
  "Categoria Clínica": string;
  Resumo: string;
  Conteúdo?: string;
  "Fonte de Referência": string;
  Status: Protocolo["status"];
  "Última Atualização": string;
  Tags?: string[];
};

function mapRecordToProtocolo(id: string, fields: ProtocoloFields): Protocolo {
  return {
    id,
    titulo: fields["Título"],
    categoriaClinica: fields["Categoria Clínica"],
    resumo: fields["Resumo"],
    conteudo: fields["Conteúdo"] ?? "",
    fonteReferencia: fields["Fonte de Referência"],
    status: fields.Status,
    ultimaAtualizacao: fields["Última Atualização"],
    tags: fields.Tags ?? [],
  };
}

export async function getProtocolosPublicados(): Promise<Protocolo[]> {
  if (!isAirtableConfigured()) {
    return mockProtocolos.filter((protocolo) => protocolo.status === "Publicado");
  }

  const records = await fetchPublishedRecords<ProtocoloFields>("Protocolos");
  return records.map((record) => mapRecordToProtocolo(record.id, record.fields));
}
