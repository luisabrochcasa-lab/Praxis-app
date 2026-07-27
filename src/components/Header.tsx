import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Header() {
  return (
    <header className="border-b border-ink-soft">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="flex items-center gap-6 font-body text-sm text-slate">
          <Link href="/protocolos" className="transition-colors hover:text-paper">
            Protocolos
          </Link>
          <span className="cursor-default text-slate-dim">Drogas</span>
          <span className="cursor-default text-slate-dim">Atlas de ECG</span>
          <span className="cursor-default text-slate-dim">Praxis Base</span>
        </nav>
      </div>
    </header>
  );
}
