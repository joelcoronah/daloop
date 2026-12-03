import { BottomNav, BottomNavFallback } from "@/components/layout/bottom-nav";
import { MainMode, MobileBrand } from "@/components/layout/shell-path";
import { NetlifyBadgeLift } from "@/components/layout/netlify-badge";
import { SiteHeader, SiteHeaderFallback } from "@/components/layout/site-header";
import { Suspense, type ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Suspense fallback={<SiteHeaderFallback />}>
        <SiteHeader />
      </Suspense>
      <Suspense fallback={null}>
        <MobileBrand />
      </Suspense>
      <main id="contenido" className="min-h-0 flex-1 overflow-y-auto pb-20 md:pb-10">
        <Suspense fallback={null}>
          <MainMode />
        </Suspense>
        {children}
      </main>
      <Suspense fallback={<BottomNavFallback />}>
        <BottomNav />
      </Suspense>
      <NetlifyBadgeLift />
    </div>
  );
}
