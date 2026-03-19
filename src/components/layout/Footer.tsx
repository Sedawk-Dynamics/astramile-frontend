"use client";

import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/careers", label: "Careers" },
    { href: "/news", label: "News" },
    { href: "/contact", label: "Contact" },
  ],
  Missions: [
    { href: "/missions", label: "Launches" },
    { href: "/vehicles", label: "Vehicles" },
    { href: "/technology", label: "Technology" },
    { href: "/partners", label: "Partners" },
  ],
  Resources: [
    { href: "/investors", label: "Investors" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
  Connect: [
    { href: "#", label: "X / Twitter" },
    { href: "#", label: "LinkedIn" },
    { href: "#", label: "YouTube" },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.04] bg-gradient-to-b from-[#06060f] to-[#04040a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <div className="mb-5">
              <Image
                src="/logos/astramlile png.png"
                alt="AstraMile"
                width={140}
                height={35}
                className="h-7 w-auto opacity-80"
              />
            </div>
            <p className="text-sm text-white/25 leading-relaxed max-w-xs">
              Building the future of space transportation. Making orbit
              accessible for everyone.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/25 hover:text-white/60 transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-20 pt-6 sm:pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/15 tracking-wider">
            &copy; {new Date().getFullYear()} AstraMile Space Technologies
          </p>

          <button
            onClick={scrollToTop}
            className="text-[10px] tracking-[0.2em] uppercase text-white/20 hover:text-white/50 transition-colors flex items-center gap-2 group"
          >
            Back to top
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="group-hover:-translate-y-1 transition-transform"
            >
              <path d="M6 10V2M3 5l3-3 3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Decorative large text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <div className="text-[12vw] font-bold tracking-tighter text-white/[0.01] text-center leading-none translate-y-[10%]">
          ASTRAMILE
        </div>
      </div>
    </footer>
  );
}
