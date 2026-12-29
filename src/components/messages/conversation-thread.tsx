"use client";

import { getDealTerms } from "@/components/listings/deal-terms";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage, getConversation, getListingById, sendMessage, sharePhone } from "@/lib/api";
import { cn } from "@/lib/cn";
import { LISTING_TYPE_LABEL, PLACEHOLDER_PHOTO } from "@/lib/constants";
import { formatDayLabel, formatTime, reputationLabel } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import type { ConversationDetail, Message, PublicUser, User } from "@/lib/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

const MAX_LENGTH = 1000;

function BackIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6.6 3.5h2.6l1.5 4-2 1.3a10.5 10.5 0 0 0 5.5 5.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function ConversationThread({ id, me }: { id: string; me: User }) {
  const conversation = useQuery({
    queryKey: queryKeys.conversation(id),
    queryFn: () => getConversation(id),
  });

  if (conversation.isPending) {
    return (
      <div role="status" className="flex-1 px-4 py-5">
        <span className="sr-only">Cargando la conversación</span>
        <div className="flex items-center gap-3">
          <div className="skeleton h-11 w-11 rounded-control" />
          <div className="skeleton h-5 w-40 rounded-control" />
        </div>
        <div className="mt-8 space-y-3">
          <div className="skeleton h-12 w-3/5 rounded-2xl" />
          <div className="skeleton ml-auto h-12 w-1/2 rounded-2xl" />
          <div className="skeleton h-16 w-2/3 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (conversation.isError) {
    return (
      <div className="m-auto w-full max-w-md px-4 py-8">
        <ErrorState description={errorMessage(conversation.error)} onRetry={() => void conversation.refetch()} />
      </div>
    );
  }

  if (!conversation.data) {
    return (
      <div className="m-auto w-full max-w-md px-4 py-8">
        <EmptyState
          title="No encontramos esta conversación"
          description="Puede que el enlace esté incompleto o que no participes en ella."
          action={<ButtonLink href="/mensajes" variant="secondary">Ver mis mensajes</ButtonLink>}
        />
      </div>
    );
  }

  return <ThreadBody conversation={conversation.data} me={me} />;
}

function ThreadBody({ conversation, me }: { conversation: ConversationDetail; me: User }) {
  const queryClient = useQueryClient();
  const other = conversation.participants.find((person) => person.id !== me.id) ?? null;
  const listing = useQuery({
    queryKey: queryKeys.listing(conversation.listingId),
    queryFn: () => getListingById(conversation.listingId),
  });
  const terms = listing.data ? getDealTerms(listing.data) : null;
  const [text, setText] = useState("");
  const [confirmPhone, setConfirmPhone] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function append(saved: Message) {
    queryClient.setQueryData<ConversationDetail | null>(queryKeys.conversation(conversation.id), (current) =>
      current ? { ...current, messages: [...current.messages, saved] } : current,
    );
    void queryClient.invalidateQueries({ queryKey: queryKeys.conversations() });
  }

  const send = useMutation({
    mutationFn: (value: string) => sendMessage(conversation.id, value),
    onSuccess: append,
    onError: (_error, value) => {
      // Se devuelve el texto al campo para no perderlo.
      setText((current) => (current ? current : value));
    },
  });

  const phone = useMutation({
    mutationFn: () => sharePhone(conversation.id),
    onSuccess: (saved) => {
      append(saved);
      setConfirmPhone(false);
    },
  });

  const messages = conversation.messages;
  const alreadyShared = messages.some((message) => message.type === "telefono" && message.senderId === me.id);
  const pendingText = send.isPending ? send.variables : null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, pendingText]);

  function onSubmit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const value = text.trim();
    if (!value || send.isPending || value.length > MAX_LENGTH) return;
    send.mutate(value);
    setText("");
    inputRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      onSubmit();
    }
  }

  const tooLong = text.trim().length > MAX_LENGTH;

  return (
    // En el teléfono: alto de pantalla menos la marca (3.5rem) y el relleno de la barra inferior (5rem).
    <div className="flex h-[calc(100dvh-8.5rem)] flex-col md:h-auto md:min-h-0 md:flex-1">
      <header className="shrink-0 border-b border-line bg-surface">
        <div className="flex items-center gap-2 px-2 py-2 md:px-4 md:py-3">
          <Link
            href="/mensajes"
            aria-label="Volver a mensajes"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-control text-primary md:hidden"
          >
            <BackIcon className="h-5 w-5" />
          </Link>
          {other ? <OtherPerson person={other} /> : <p className="font-semibold">Conversación</p>}
        </div>
        <Link
          href={`/publicaciones/${conversation.listingId}`}
          className="flex items-center gap-3 border-t border-line px-4 py-2 transition-colors duration-150 hover:bg-accent-soft focus-visible:-outline-offset-2"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-line">
            {listing.data ? (
              <Image src={listing.data.photos[0] ?? PLACEHOLDER_PHOTO} alt="" fill sizes="40px" className="object-cover" />
            ) : null}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium">
              {listing.data ? <span className="sr-only">Ver la publicación: </span> : null}
              {conversation.listingTitle}
            </span>
            <span className="block truncate text-xs text-muted">
              {listing.data ? (
                <>
                  {LISTING_TYPE_LABEL[listing.data.type]}
                  {terms ? `. ${terms.label}: ${terms.value}` : null}
                </>
              ) : (
                "Ver la publicación"
              )}
            </span>
          </span>
          {listing.data ? <StatusBadge status={listing.data.status} /> : null}
        </Link>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-5" aria-live="polite" aria-relevant="additions">
        {messages.length === 0 && !pendingText ? (
          <div className="mx-auto max-w-xs py-10 text-center">
            <p className="font-semibold">Escribe el primer mensaje</p>
            <p className="mt-1 text-sm text-muted">
              Saluda, cuenta por qué te interesa y propón cuándo podrían verse.
            </p>
          </div>
        ) : (
          <MessageList messages={messages} me={me} other={other} pendingText={pendingText} />
        )}
        <div ref={endRef} />
      </div>

      <div className="shrink-0 border-t border-line bg-surface px-3 pt-2 pb-3 md:px-4">
        {confirmPhone ? (
          <div role="group" aria-labelledby="confirmar-telefono" className="mb-2 rounded-xl bg-accent-soft px-3 py-3 ring-1 ring-line">
            <p id="confirmar-telefono" className="text-sm font-medium">
              ¿Compartir tu número{other ? ` con ${other.name}` : ""}?
            </p>
            <p className="mt-0.5 text-sm text-muted">Lo verá en este chat. No se puede retirar después.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="secondary" loading={phone.isPending} onClick={() => phone.mutate()}>
                {phone.isPending ? "Compartiendo…" : "Sí, compartir"}
              </Button>
              <Button variant="ghost" disabled={phone.isPending} onClick={() => setConfirmPhone(false)}>
                Cancelar
              </Button>
            </div>
            {phone.isError ? (
              <p role="alert" className="mt-2 text-sm font-medium text-danger">{errorMessage(phone.error)}</p>
            ) : null}
          </div>
        ) : !alreadyShared ? (
          <button
            type="button"
            onClick={() => setConfirmPhone(true)}
            className="mb-1 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control px-2 text-sm font-medium text-primary hover:bg-primary-soft"
          >
            <PhoneIcon className="h-4 w-4" />
            Compartir mi teléfono
          </button>
        ) : null}

        <form onSubmit={onSubmit} className="flex items-end gap-2">
          <label htmlFor="mensaje" className="sr-only">
            Escribe un mensaje
          </label>
          <textarea
            id="mensaje"
            ref={inputRef}
            rows={1}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Escribe un mensaje"
            aria-invalid={tooLong || undefined}
            aria-describedby={tooLong ? "mensaje-error" : undefined}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-[1.375rem] bg-paper px-4 py-2.5 text-base leading-6 ring-1 ring-line-strong [field-sizing:content] placeholder:text-muted focus:ring-2 focus:ring-primary focus:outline-none aria-invalid:ring-danger"
          />
          <button
            type="submit"
            aria-label="Enviar"
            disabled={!text.trim() || tooLong}
            aria-busy={send.isPending || undefined}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control bg-surface text-primary ring-1 ring-line transition-colors duration-150 hover:bg-primary-soft disabled:cursor-not-allowed disabled:bg-paper disabled:text-line-strong"
          >
            {send.isPending ? <Spinner className="h-5 w-5" /> : <SendIcon className="h-5 w-5" />}
          </button>
        </form>
        {tooLong ? (
          <p id="mensaje-error" className="mt-1 text-sm font-medium text-danger">
            El mensaje puede tener hasta {MAX_LENGTH} caracteres.
          </p>
        ) : null}
        {send.isError ? (
          <p role="alert" className="mt-1 text-sm font-medium text-danger">
            No se envió: {errorMessage(send.error)}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function OtherPerson({ person }: { person: PublicUser }) {
  return (
    <Link href={`/perfil/${person.id}`} className="flex min-h-11 min-w-0 items-center gap-3 rounded-control pr-3">
      <Avatar name={person.name} size="sm" />
      <span className="min-w-0">
        <span className="block truncate font-semibold leading-tight">{person.name}</span>
        <span className="block truncate text-xs text-muted">
          {person.zone}. {reputationLabel(person.reputation)}
        </span>
      </span>
    </Link>
  );
}

function MessageList({
  messages,
  me,
  other,
  pendingText,
}: {
  messages: Message[];
  me: User;
  other: PublicUser | null;
  pendingText: string | null | undefined;
}) {
  return (
    <ol className="space-y-1.5">
      {messages.map((message, index) => {
        const previous = messages[index - 1];
        const newDay = !previous || formatDayLabel(previous.sentAt) !== formatDayLabel(message.sentAt);
        const mine = message.senderId === me.id;
        const grouped = !newDay && previous?.senderId === message.senderId;
        return (
          <li key={message.id} className={cn(!grouped && !newDay && "pt-2")}>
            {newDay ? (
              <p className="py-3 text-center text-xs font-medium text-muted first-letter:uppercase">
                {formatDayLabel(message.sentAt)}
              </p>
            ) : null}
            {message.type === "telefono" ? (
              <PhoneMessage message={message} mine={mine} name={mine ? "Tu" : (other?.name ?? "La otra persona")} />
            ) : (
              <Bubble mine={mine} time={formatTime(message.sentAt)}>
                {message.text}
              </Bubble>
            )}
          </li>
        );
      })}
      {pendingText ? (
        <li className="pt-2">
          <Bubble mine time="Enviando…" pending>
            {pendingText}
          </Bubble>
        </li>
      ) : null}
    </ol>
  );
}

function Bubble({
  mine,
  time,
  pending = false,
  children,
}: {
  mine: boolean;
  time: string;
  pending?: boolean;
  children: string;
}) {
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2 md:max-w-[70%]",
          // Azul solo para lo que se toca: tus mensajes van en tinta.
          mine ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-surface ring-1 ring-line",
          pending && "opacity-70",
        )}
      >
        <span className="sr-only">{mine ? "Tú: " : ""}</span>
        <p className="text-[0.9375rem] leading-relaxed break-words whitespace-pre-wrap">{children}</p>
        <p className={cn("mt-0.5 text-right text-[0.6875rem] tabular-nums", mine ? "text-white/75" : "text-muted")}>
          {time}
        </p>
      </div>
    </div>
  );
}

function PhoneMessage({ message, mine, name }: { message: Message; mine: boolean; name: string }) {
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div className="flex max-w-[85%] items-center gap-3 rounded-2xl bg-surface px-3.5 py-2.5 ring-1 ring-line md:max-w-[70%]">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-paper text-muted ring-1 ring-line">
          <PhoneIcon className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-muted">
            {mine ? "Compartiste tu teléfono" : `Teléfono de ${name}`} a las {formatTime(message.sentAt)}
          </span>
          <a
            href={`tel:${message.text.replace(/[^\d+]/g, "")}`}
            className="block font-semibold text-primary tabular-nums underline-offset-2 hover:underline"
          >
            {message.text}
          </a>
        </span>
      </div>
    </div>
  );
}
