"use client";

import { ChatIcon, ExploreIcon, PlusIcon, UserIcon } from "@/components/layout/icons";
import { cn } from "@/lib/cn";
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
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => {
          const active = pathname ? isActive(pathname, item.href) : false;
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1 text-xs font-semibold text-muted transition-opacity duration-150 active:opacity-70",
                  active && "text-primary",
                )}
              >
                {item.href === "/publicar" ? (
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                ) : (
                  <Icon className="h-6 w-6" />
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
