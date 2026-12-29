"use client";

import { LogoutButton } from "@/components/auth/logout-button";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Explorar" },
  { href: "/mis-publicaciones", label: "Mis publicaciones" },
  { href: "/mensajes", label: "Mensajes" },
  { href: "/ranking", label: "Ranking" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { data: user } = useCurrentUser();
  return <SiteHeaderView pathname={pathname} userName={user?.name} />;
}

export function SiteHeaderFallback() {
  return <SiteHeaderView pathname={null} />;
}

function SiteHeaderView({
  pathname,
  userName,
}: {
  pathname: string | null;
  userName?: string;
}) {
  return (
    <header className="sticky top-0 z-20 hidden border-b border-line bg-paper md:block">
      <div className="mx-auto flex h-16 max-w-6xl items-stretch gap-8 px-6">
        <div className="flex items-center">
          <Logo />
        </div>
        <nav aria-label="Principal" className="flex items-stretch gap-5">
          {links.map((link) => {
            const active = Boolean(pathname && isActive(pathname, link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center border-b-2 text-sm font-medium",
                  active
                    ? "border-primary text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {userName ? (
            <>
              <Link href="/perfil" className="inline-flex min-h-11 items-center text-sm font-medium text-ink">
                {userName}
              </Link>
              <LogoutButton />
            </>
          ) : (
            <Link href="/entrar" className="inline-flex min-h-11 items-center text-sm font-medium text-ink hover:text-primary">
              Entrar
            </Link>
          )}
          {/* En /publicar el envío del formulario es la acción principal: no se repite aquí. */}
          {pathname !== "/publicar" ? (
            <ButtonLink href="/publicar" variant="primary">
              Publicar
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </header>
  );
}
