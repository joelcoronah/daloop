"use client";

import { Logo } from "@/components/layout/logo";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

export function MobileBrand() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <div className="sticky top-0 z-20 flex h-14 items-center border-b border-line bg-surface/95 px-4 backdrop-blur md:hidden">
      <Logo />
    </div>
  );
}

/** Ajusta el scroll del main sin envolver la página, para que el prerender no lea `params` dentro de un fallback. */
export function MainMode() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const main = document.getElementById("contenido");
    if (!main) return;
    const explore = pathname === "/";
    main.classList.toggle("overflow-hidden", explore);
    main.classList.toggle("overflow-y-auto", !explore);
    main.classList.toggle("pb-20", !explore);
    main.classList.toggle("md:pb-10", !explore);
  }, [pathname]);

  return null;
}
