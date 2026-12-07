import { MarkIcon } from "@/components/layout/icons";
import { APP_NAME } from "@/lib/constants";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex cursor-pointer items-center gap-2 rounded-xl">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-ink shadow-[0_0_0_2px_var(--color-ink)]">
        <MarkIcon className="h-5 w-5" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight">{APP_NAME}</span>
    </Link>
  );
}
