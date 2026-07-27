import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { ModuleGrid } from "@/components/ModuleGrid";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="flex flex-col items-center gap-8 px-6 py-24 text-center">
          <h1 className="max-w-2xl font-heading text-4xl leading-tight text-paper sm:text-5xl">
            A ferramenta que você abre no plantão
          </h1>
          <p className="max-w-xl font-body text-base text-slate">
            Protocolos, diluições e reconhecimento de padrões — precisos,
            revisados por especialistas, prontos para consulta.
          </p>
          <SearchBar />
        </section>

        <section className="border-t border-ink-soft px-6 py-16">
          <div className="mx-auto flex max-w-3xl flex-col gap-4 text-center">
            <span className="font-technical text-xs uppercase tracking-widest text-petrol-light">
              Praxis Agora
            </span>
            <h2 className="font-heading text-2xl text-paper">
              Não é uma plataforma de cursos
            </h2>
            <p className="font-body text-base text-slate">
              É a ferramenta de consulta diária do profissional de emergência —
              para revisar uma diluição, checar um protocolo, ou reconhecer um
              padrão de ECG no momento em que precisa. Cursos existem
              (&ldquo;Praxis Base&rdquo;), mas são secundários ao produto
              principal.
            </p>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 font-heading text-2xl text-paper">Módulos</h2>
            <ModuleGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
