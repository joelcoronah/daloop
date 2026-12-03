"use client";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Logo } from "@/components/layout/logo";
import { SiteHeader } from "@/components/layout/site-header";
import { cn } from "@/lib/cn";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const showMobileBrand = pathname !== "/";

  return (
    <div className="flex min-h-full flex-col">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <SiteHeader />
      {showMobileBrand ? (
        <div className="sticky top-0 z-20 flex h-14 items-center border-b border-line bg-surface/95 px-4 backdrop-blur md:hidden">
          <Logo />
        </div>
      ) : null}
      <main
        id="contenido"
        className={cn("min-h-0 flex-1", pathname === "/" ? "overflow-hidden" : "overflow-y-auto pb-20 md:pb-10")}
      >
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
