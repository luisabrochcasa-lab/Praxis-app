import Link from "next/link";

type Module = {
  title: string;
  description: string;
  href?: string;
  group: "agora" | "base";
};

const modules: Module[] = [
  {
    title: "Protocolos",
    description: "Condutas clínicas revisadas, prontas para consulta durante o plantão.",
    href: "/protocolos",
    group: "agora",
  },
  {
    title: "Calculadora de Diluição",
    description: "Peso, dose alvo e diluição disponível → velocidade de infusão em mL/h.",
    group: "agora",
  },
  {
    title: "Atlas de ECG",
    description: "Reconhecimento visual de padrões com diferencial e conduta associada.",
    group: "agora",
  },
  {
    title: "Drogas",
    description: "Indicações, concentrações e contraindicações por droga.",
    group: "agora",
  },
  {
    title: "Casos",
    description: "Discussões clínicas de casos reais, com desfecho e racional.",
    group: "agora",
  },
  {
    title: "Procedimentos",
    description: "Passo a passo técnico dos procedimentos mais frequentes na emergência.",
    group: "agora",
  },
];

function ModuleCard({ module }: { module: Module }) {
  const content = (
    <div className="group flex h-full flex-col gap-2 rounded-lg border border-ink-soft bg-ink-mid p-6 transition-colors hover:border-petrol">
      <h3 className="font-heading text-lg text-paper">{module.title}</h3>
      <p className="font-body text-sm text-slate">{module.description}</p>
      {!module.href && (
        <span className="mt-auto pt-3 font-technical text-xs uppercase tracking-wide text-slate-dim">
          Em breve
        </span>
      )}
    </div>
  );

  if (module.href) {
    return (
      <Link href={module.href} className="block h-full">
        {content}
      </Link>
    );
  }

  return content;
}

export function ModuleGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {modules.map((module) => (
        <ModuleCard key={module.title} module={module} />
      ))}
    </div>
  );
}
