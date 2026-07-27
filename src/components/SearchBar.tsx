"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/protocolos?q=${encodeURIComponent(trimmed)}` : "/protocolos");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-2xl items-center gap-3 rounded-lg border border-ink-soft bg-ink-mid px-5 py-4 transition-colors focus-within:border-petrol"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-slate"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M21 21L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar protocolo, droga ou padrão de ECG…"
        className="w-full bg-transparent font-body text-base text-paper placeholder:text-slate-dim focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-md bg-petrol px-4 py-2 font-body text-sm font-medium text-paper transition-colors hover:bg-petrol-light"
      >
        Buscar
      </button>
    </form>
  );
}
