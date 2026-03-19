import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium tracking-[0.08em] uppercase transition-all duration-500 group";

  const sizes = {
    sm: "px-5 py-2.5 text-[10px] rounded-lg",
    md: "px-7 py-3 text-[11px] rounded-lg",
    lg: "px-9 py-4 text-[11px] rounded-lg",
  };

  const variants = {
    primary:
      "bg-white text-[#06060f] hover:bg-white/90 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]",
    outline:
      "border border-white/[0.12] text-white/70 hover:border-white/25 hover:text-white hover:bg-white/[0.03]",
    ghost:
      "text-white/50 hover:text-white hover:bg-white/[0.03]",
  };

  return (
    <Link
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
      >
        <path
          d="M1 7h11M8 3l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
