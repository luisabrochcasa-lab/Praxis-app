import { LogoMark } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <LogoMark className="text-slate-dim" size={16} />
          <span className="font-body">Praxis</span>
        </div>
        <p className="font-body text-slate-dim">
          Conteúdo clínico revisado por especialistas. A decisão final é sempre
          do médico responsável.
        </p>
      </div>
    </footer>
  );
}
