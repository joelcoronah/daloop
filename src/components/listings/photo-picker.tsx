"use client";

import { errorMessage } from "@/lib/api";
import { photoToDataUrl } from "@/lib/images";
import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";

const MAX_PHOTOS = 3;

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z" />
      <circle cx="12" cy="13.2" r="3.3" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  );
}

/**
 * Hasta tres fotos desde la cámara o la galería. Se reducen en el navegador.
 * La primera es la portada.
 */
export function PhotoPicker({
  photos,
  onChange,
  onBusyChange,
}: {
  photos: string[];
  onChange: (photos: string[]) => void;
  onBusyChange: (busy: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const [pending, setPending] = useState(0);
  const [error, setError] = useState("");
  const free = MAX_PHOTOS - photos.length - pending;

  async function onFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    // Se limpia para que elegir la misma foto otra vez dispare el cambio.
    event.target.value = "";
    if (files.length === 0) return;

    const accepted = files.slice(0, Math.max(free, 0));
    setError(files.length > accepted.length ? `Puedes subir hasta ${MAX_PHOTOS} fotos.` : "");
    if (accepted.length === 0) return;

    setPending(accepted.length);
    onBusyChange(true);
    const results = await Promise.allSettled(accepted.map((file) => photoToDataUrl(file)));
    const added = results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));
    const failed = results.find((result) => result.status === "rejected");
    if (failed && failed.status === "rejected") setError(errorMessage(failed.reason));
    onChange([...photos, ...added].slice(0, MAX_PHOTOS));
    setPending(0);
    onBusyChange(false);
  }

  function remove(index: number) {
    onChange(photos.filter((_, photoIndex) => photoIndex !== index));
    setError("");
    // El botón quitado desaparece: el foco pasa a "Añadir", que existe tras el siguiente render.
    requestAnimationFrame(() => addRef.current?.focus());
  }

  return (
    <div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {photos.map((photo, index) => (
          <li key={`${index}-${photo.slice(-24)}`} className="relative aspect-square overflow-hidden rounded-xl bg-line ring-1 ring-line">
            <Image src={photo} alt={`Foto ${index + 1}`} fill sizes="(min-width: 640px) 180px, 33vw" className="object-cover" />
            {index === 0 ? (
              <span className="absolute bottom-1.5 left-1.5 rounded-control bg-surface px-2 py-0.5 text-xs font-medium text-ink shadow-soft">
                Portada
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Quitar la foto ${index + 1}`}
              className="absolute top-0 right-0 grid h-11 w-11 cursor-pointer place-items-center"
            >
              <span className="grid h-7 w-7 place-items-center rounded-control bg-surface text-ink shadow-soft ring-1 ring-line">
                <CloseIcon className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
        {Array.from({ length: pending }, (_, index) => (
          <li key={`pending-${index}`} className="skeleton aspect-square rounded-xl" aria-hidden="true" />
        ))}
        {free > 0 ? (
          <li className="aspect-square">
            <button
              ref={addRef}
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line-strong bg-surface px-2 text-center text-primary transition-colors duration-150 hover:bg-primary-soft"
            >
              <CameraIcon className="h-6 w-6" />
              <span className="text-sm font-medium">{photos.length === 0 ? "Añadir fotos" : "Añadir otra"}</span>
              <span className="text-xs text-muted tabular-nums">
                {photos.length} de {MAX_PHOTOS}
              </span>
            </button>
          </li>
        ) : null}
      </ul>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => {
          void onFiles(event);
        }}
      />
      <p className="mt-2 text-sm text-muted" role="status">
        {pending > 0 ? "Preparando las fotos…" : null}
      </p>
      {error ? <p className="text-sm font-medium text-danger">{error}</p> : null}
    </div>
  );
}
