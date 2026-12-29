"use client";

import { SignInRequired } from "@/components/auth/sign-in-required";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { PhotoPicker } from "@/components/listings/photo-picker";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/empty-state";
import { TextAreaField, TextField } from "@/components/ui/fields";
import { TypeIcon } from "@/components/ui/type-icon";
import { createListing, errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  LISTING_TYPE_DESCRIPTION,
  LISTING_TYPE_LABEL,
  LISTING_TYPES,
} from "@/lib/constants";
import type { GeoPoint } from "@/lib/geo";
import type { ListingCategory, ListingType, User } from "@/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";

const LocationPickerMap = dynamic(() => import("@/components/map/location-picker-map"), {
  ssr: false,
  loading: () => <div className="skeleton h-60 rounded-card md:h-72" />,
});

const TYPE_ICON_CLASS: Record<ListingType, string> = {
  regalo: "text-regalo",
  trueque: "text-trueque",
  prestamo: "text-prestamo",
};

/** Paso de redondeo en grados (≈ 200 m): se guarda un punto aproximado, nunca la dirección. */
const COORD_STEP = 0.002;

function approximate(value: number): number {
  return Number((Math.round(value / COORD_STEP) * COORD_STEP).toFixed(4));
}

type FieldName = "title" | "description" | "category" | "city" | "zone" | "location";

/** Orden en que se enfoca el primer error. */
const FIELD_ORDER: FieldName[] = ["title", "description", "category", "city", "zone", "location"];
const FIELD_ID: Record<FieldName, string> = {
  title: "publicar-titulo",
  description: "publicar-descripcion",
  category: "publicar-categoria",
  city: "publicar-ciudad",
  zone: "publicar-zona",
  location: "publicar-ubicacion",
};

interface Draft {
  type: ListingType;
  photos: string[];
  title: string;
  description: string;
  category: ListingCategory | null;
  wantedInExchange: string;
  loanDuration: string;
  city: string;
  zone: string;
  point: GeoPoint | null;
}

/** Mismas reglas que `cleanListingInput` en la capa de datos, para avisar antes de enviar. */
function validate(draft: Draft): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const title = draft.title.trim();
  const description = draft.description.trim();
  if (title.length < 4) errors.title = "Escribe un título de al menos 4 caracteres.";
  else if (title.length > 80) errors.title = "El título puede tener hasta 80 caracteres.";
  if (description.length < 10) errors.description = "Cuéntalo con un poco más de detalle (10 caracteres o más).";
  else if (description.length > 2000) errors.description = "La descripción puede tener hasta 2000 caracteres.";
  if (!draft.category) errors.category = "Elige una categoría.";
  if (!draft.city.trim()) errors.city = "Indica la ciudad.";
  if (!draft.zone.trim()) errors.zone = "Indica la zona o el barrio.";
  if (!draft.point) errors.location = "Marca en el mapa un punto aproximado.";
  return errors;
}

export function PublishForm() {
  const user = useCurrentUser();

  if (user.isPending) {
    return (
      <div role="status" className="mx-auto w-full max-w-xl px-4 py-6 md:py-10">
        <span className="sr-only">Cargando el formulario</span>
        <div className="skeleton h-9 w-56 rounded-control" />
        <div className="skeleton mt-6 h-24 rounded-card" />
        <div className="skeleton mt-4 h-32 rounded-card" />
        <div className="skeleton mt-4 h-11 rounded-xl" />
      </div>
    );
  }

  if (user.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState description={errorMessage(user.error)} onRetry={() => void user.refetch()} />
      </div>
    );
  }

  if (!user.data) {
    return (
      <SignInRequired
        title="Entra para publicar"
        description="Así quien se interese puede escribirte por el chat. Tu teléfono y tu correo no se muestran."
        returnTo="/publicar"
      />
    );
  }

  return <PublishFormBody user={user.data} />;
}

function PublishFormBody({ user }: { user: User }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft>({
    type: "regalo",
    photos: [],
    title: "",
    description: "",
    category: null,
    wantedInExchange: "",
    loanDuration: "",
    city: user.city,
    zone: user.zone,
    point: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [photosBusy, setPhotosBusy] = useState(false);
  const [busyNotice, setBusyNotice] = useState(false);

  const errors = submitted ? validate(draft) : {};

  const publish = useMutation({
    mutationFn: createListing,
    onSuccess: async (listing) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["listings"] }),
        queryClient.invalidateQueries({ queryKey: ["my-listings"] }),
      ]);
      router.push(`/publicaciones/${listing.id}`);
    },
  });

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (publish.isPending || publish.isSuccess) return;
    if (photosBusy) {
      setBusyNotice(true);
      return;
    }
    setSubmitted(true);
    const found = validate(draft);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      document.getElementById(FIELD_ID[first])?.focus();
      return;
    }
    if (!draft.category || !draft.point) return;

    publish.mutate({
      type: draft.type,
      photos: draft.photos,
      title: draft.title,
      description: draft.description,
      category: draft.category,
      wantedInExchange: draft.type === "trueque" ? draft.wantedInExchange : undefined,
      loanDuration: draft.type === "prestamo" ? draft.loanDuration : undefined,
      city: draft.city,
      zone: draft.zone,
      latitude: approximate(draft.point.latitude),
      longitude: approximate(draft.point.longitude),
    });
  }

  const sending = publish.isPending || publish.isSuccess;

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-6 pb-12 md:py-10">
      <h1 className="font-display text-[1.75rem] leading-[1.1] font-semibold md:text-4xl">
        ¿Qué quieres ofrecer?
      </h1>
      <p className="mt-3 text-muted">
        Regálalo, préstalo o cámbialo con alguien de tu zona. Nada se vende.
      </p>

      <form className="mt-8 space-y-10" onSubmit={onSubmit} noValidate>
        <Section title="Cómo lo ofreces">
          <fieldset>
            <legend className="sr-only">Tipo de publicación</legend>
            <div className="grid grid-cols-3 gap-2">
              {LISTING_TYPES.map((type) => {
                const selected = draft.type === type;
                return (
                  <label
                    key={type}
                    className={cn(
                      "relative flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl bg-surface px-2 py-3 text-center ring-1 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                      selected ? "bg-primary-soft ring-primary" : "ring-line hover:bg-accent-soft",
                    )}
                  >
                    <input
                      type="radio"
                      name="tipo"
                      value={type}
                      checked={selected}
                      onChange={() => set("type", type)}
                      className="sr-only"
                    />
                    <TypeIcon type={type} className={cn("h-6 w-6", TYPE_ICON_CLASS[type])} />
                    <span className={cn("text-sm", selected ? "font-semibold text-ink" : "font-medium")}>
                      {LISTING_TYPE_LABEL[type]}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <p className="mt-3 text-sm text-muted" aria-live="polite">
            {LISTING_TYPE_DESCRIPTION[draft.type]}
          </p>

          {draft.type === "trueque" ? (
            <div className="mt-4">
              <TextField
                id="publicar-a-cambio"
                label="¿Qué te gustaría a cambio? (opcional)"
                placeholder="Ej.: una bicicleta, herramientas, ropa de niño"
                maxLength={120}
                value={draft.wantedInExchange}
                onChange={(event) => set("wantedInExchange", event.target.value)}
              />
            </div>
          ) : null}
          {draft.type === "prestamo" ? (
            <div className="mt-4">
              <TextField
                id="publicar-tiempo"
                label="¿Por cuánto tiempo lo prestas? (opcional)"
                placeholder="Ej.: un fin de semana, hasta dos semanas"
                maxLength={80}
                value={draft.loanDuration}
                onChange={(event) => set("loanDuration", event.target.value)}
              />
            </div>
          ) : null}
        </Section>

        <Section title="Fotos" description="Hasta 3. La primera es la portada. Si no subes ninguna, usamos una imagen genérica.">
          <PhotoPicker
            photos={draft.photos}
            onChange={(photos) => set("photos", photos)}
            onBusyChange={(busy) => {
              setPhotosBusy(busy);
              if (!busy) setBusyNotice(false);
            }}
          />
        </Section>

        <Section title="Qué es">
          <div className="space-y-5">
            <TextField
              id={FIELD_ID.title}
              label="Título"
              placeholder="Ej.: Sillón de dos puestos"
              autoComplete="off"
              maxLength={80}
              counter={`${draft.title.trim().length}/80`}
              value={draft.title}
              error={errors.title}
              onChange={(event) => set("title", event.target.value)}
            />
            <TextAreaField
              id={FIELD_ID.description}
              label="Descripción"
              placeholder="Cómo está, medidas, desde cuándo lo tienes y cuándo se puede retirar."
              maxLength={2000}
              counter={draft.description.length > 1800 ? `${draft.description.trim().length}/2000` : undefined}
              value={draft.description}
              error={errors.description}
              onChange={(event) => set("description", event.target.value)}
            />
            <fieldset aria-describedby={errors.category ? `${FIELD_ID.category}-error` : undefined}>
              <legend className="text-sm font-medium">Categoría</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {CATEGORIES.map((category, index) => {
                  const selected = draft.category === category;
                  return (
                    <label
                      key={category}
                      className={cn(
                        "inline-flex h-10 cursor-pointer items-center rounded-control px-4 text-sm font-medium transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                        selected ? "chip-on" : "bg-surface ring-1 ring-line hover:bg-primary-soft",
                      )}
                    >
                      <input
                        id={index === 0 ? FIELD_ID.category : undefined}
                        type="radio"
                        name="categoria"
                        value={category}
                        checked={selected}
                        onChange={() => set("category", category)}
                        className="sr-only"
                      />
                      {CATEGORY_LABEL[category]}
                    </label>
                  );
                })}
              </div>
              {errors.category ? (
                <p id={`${FIELD_ID.category}-error`} className="mt-1.5 text-sm font-medium text-danger">
                  {errors.category}
                </p>
              ) : null}
            </fieldset>
          </div>
        </Section>

        <Section
          title="Dónde está"
          description="Mostramos un punto aproximado, a unos 200 metros. Nunca tu dirección."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id={FIELD_ID.city}
              label="Ciudad"
              autoComplete="address-level2"
              value={draft.city}
              error={errors.city}
              onChange={(event) => set("city", event.target.value)}
            />
            <TextField
              id={FIELD_ID.zone}
              label="Zona o barrio"
              autoComplete="off"
              value={draft.zone}
              error={errors.zone}
              onChange={(event) => set("zone", event.target.value)}
            />
          </div>
          <div className="mt-4">
            {/* Destino del foco cuando falta el punto: el mapa no es un control nativo. */}
            <p
              id={FIELD_ID.location}
              tabIndex={-1}
              className="text-sm font-medium focus:outline-none"
            >
              Punto en el mapa
            </p>
            <div className="mt-1.5">
              <LocationPickerMap
                value={draft.point}
                onChange={(point) => set("point", point)}
                type={draft.type}
                invalid={!!errors.location}
              />
            </div>
            {errors.location ? (
              <p className="mt-1 text-sm font-medium text-danger">{errors.location}</p>
            ) : null}
          </div>
        </Section>

        <div className="border-t border-line pt-6">
          {busyNotice ? (
            <p role="status" className="mb-3 text-sm font-medium text-muted">
              Espera a que terminen de prepararse las fotos.
            </p>
          ) : null}
          {publish.isError ? (
            <p role="alert" className="mb-3 text-sm font-medium text-danger">
              {errorMessage(publish.error)}
            </p>
          ) : null}
          {submitted && Object.keys(errors).length > 0 ? (
            <p role="alert" className="mb-3 text-sm font-medium text-danger">
              Revisa los campos marcados.
            </p>
          ) : null}
          <Button type="submit" loading={sending} className="w-full sm:w-auto sm:px-8">
            {sending ? "Publicando…" : "Publicar"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}
