import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProtocolosPublicados } from "@/lib/protocolos";
import type { Protocolo } from "@/types/content";

function matchesQuery(protocolo: Protocolo, query: string) {
  const haystack = [
    protocolo.titulo,
    protocolo.categoriaClinica,
    protocolo.resumo,
    ...protocolo.tags,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function ProtocoloCard({ protocolo }: { protocolo: Protocolo }) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-ink-soft bg-ink-mid p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="font-technical text-xs uppercase tracking-wide text-petrol-light">
          {protocolo.categoriaClinica}
        </span>
        <span className="font-technical text-xs text-slate-dim">
          {protocolo.ultimaAtualizacao}
        </span>
      </div>
      <h3 className="font-heading text-lg text-paper">{protocolo.titulo}</h3>
      <p className="font-body text-sm text-slate">{protocolo.resumo}</p>
      {protocolo.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {protocolo.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-ink-soft px-2 py-0.5 font-technical text-xs text-slate"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default async function ProtocolosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const protocolos = await getProtocolosPublicados();
  const filtered = q ? protocolos.filter((protocolo) => matchesQuery(protocolo, q)) : protocolos;

  return (
    <>
      <Header />
      <main className="flex-1 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-heading text-3xl text-paper">Protocolos</h1>
          <p className="mt-2 font-body text-sm text-slate">
            {q
              ? `Resultados para "${q}"`
              : "Condutas clínicas revisadas, prontas para consulta durante o plantão."}
          </p>

          <div className="mt-10 flex flex-col gap-4">
            {filtered.length === 0 && (
              <p className="font-body text-sm text-slate-dim">
                Nenhum protocolo encontrado.
              </p>
            )}
            {filtered.map((protocolo) => (
              <ProtocoloCard key={protocolo.id} protocolo={protocolo} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
