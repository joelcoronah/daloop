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
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        <Logo />
        <nav aria-label="Principal" className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname && isActive(pathname, link.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 text-sm font-medium",
                pathname && isActive(pathname, link.href)
                  ? "bg-primary-soft text-primary-strong"
                  : "text-muted hover:text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {/* En /publicar el envío del formulario es la acción principal: no se repite aquí. */}
          {pathname !== "/publicar" ? (
            <ButtonLink href="/publicar" variant="primary">
              Publicar
            </ButtonLink>
          ) : null}
          {userName ? (
            <>
              <Link
                href="/perfil"
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium"
              >
                {userName}
              </Link>
              <LogoutButton />
            </>
          ) : (
            <ButtonLink href="/entrar" variant="secondary">
              Entrar
            </ButtonLink>
          )}
        </div>
      </div>
    </header>
  );
}
