"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const session = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.currentUser(), null);
      router.push("/");
    },
  });

  return (
    <Button
      variant="secondary"
      className={className}
      disabled={session.isPending}
      onClick={() => session.mutate()}
    >
      {session.isPending ? "Saliendo…" : "Salir"}
    </Button>
  );
}
