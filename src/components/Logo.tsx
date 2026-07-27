type LogoProps = {
  className?: string;
  size?: number;
};

// Símbolo "cantos de mira": quatro cantos em ângulo reto + ponto central sólido.
// Apenas ângulos retos, sem curvas — não usar arredondamento aqui.
export function LogoMark({ className, size = 24 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* canto superior esquerdo */}
      <path d="M2 8V2H8" stroke="currentColor" strokeWidth="2" />
      {/* canto superior direito */}
      <path d="M16 2H22V8" stroke="currentColor" strokeWidth="2" />
      {/* canto inferior direito */}
      <path d="M22 16V22H16" stroke="currentColor" strokeWidth="2" />
      {/* canto inferior esquerdo */}
      <path d="M8 22H2V16" stroke="currentColor" strokeWidth="2" />
      {/* ponto central sólido */}
      <rect x="10.5" y="10.5" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className="text-petrol" size={22} />
      <span className="font-heading text-lg tracking-tight text-paper">
        Praxis
      </span>
    </div>
  );
}
