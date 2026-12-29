"use client";

import { ChatIcon, ExploreIcon, PlusIcon, UserIcon } from "@/components/layout/icons";
import { cn } from "@/lib/cn";
import { requestMapView } from "@/lib/map-view-request";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";

const items: Array<{
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { href: "/", label: "Explorar", icon: ExploreIcon },
  { href: "/publicar", label: "Publicar", icon: PlusIcon },
  { href: "/mensajes", label: "Mensajes", icon: ChatIcon },
  { href: "/perfil", label: "Perfil", icon: UserIcon },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname();
  return <BottomNavView pathname={pathname} />;
}

export function BottomNavFallback() {
  return <BottomNavView pathname={null} />;
}

function BottomNavView({ pathname }: { pathname: string | null }) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => {
          const active = pathname ? isActive(pathname, item.href) : false;
          const Icon = item.icon;
          const publish = item.href === "/publicar";
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onNavigate={
                  item.href === "/"
                    ? (event) => {
                        requestMapView();
                        // Ya en Explorar no hay a dónde ir, y navegar quitaría ?estado= de la dirección.
                        if (pathname === "/") event.preventDefault();
                      }
                    : undefined
                }
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex min-h-16 cursor-pointer flex-col items-center justify-center gap-0.5 text-xs font-medium",
                  active ? "text-ink" : "text-muted",
                )}
              >
                {publish ? (
                  <span className="grid h-9 w-9 place-items-center rounded-control bg-primary text-on-primary transition-transform duration-150 group-active:scale-95">
                    <Icon className="h-5 w-5" />
                  </span>
                ) : (
                  <span
                    className={cn(
                      "grid h-8 w-14 place-items-center rounded-control transition-colors duration-150",
                      active && "bg-paper",
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                )}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
