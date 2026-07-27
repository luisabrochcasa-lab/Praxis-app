const AIRTABLE_API_URL = "https://api.airtable.com/v0";

type AirtableRecord<TFields> = {
  id: string;
  fields: TFields;
};

type AirtableListResponse<TFields> = {
  records: AirtableRecord<TFields>[];
  offset?: string;
};

export function isAirtableConfigured() {
  return Boolean(process.env.AIRTABLE_API_KEY && process.env.AIRTABLE_BASE_ID);
}

// Busca todos os registros de uma tabela do Airtable, paginando automaticamente.
// Filtra por Status = "Publicado" via formula, seguindo a regra editorial do produto.
export async function fetchPublishedRecords<TFields>(
  table: string,
): Promise<AirtableRecord<TFields>[]> {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error(
      "Airtable não configurado: defina AIRTABLE_API_KEY e AIRTABLE_BASE_ID.",
    );
  }

  const records: AirtableRecord<TFields>[] = [];
  let offset: string | undefined;

  do {
    const url = new URL(`${AIRTABLE_API_URL}/${baseId}/${encodeURIComponent(table)}`);
    url.searchParams.set("filterByFormula", `{Status} = "Publicado"`);
    if (offset) url.searchParams.set("offset", offset);

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(
        `Falha ao buscar tabela "${table}" no Airtable: ${response.status}`,
      );
    }

    const data = (await response.json()) as AirtableListResponse<TFields>;
    records.push(...data.records);
    offset = data.offset;
  } while (offset);

  return records;
}
