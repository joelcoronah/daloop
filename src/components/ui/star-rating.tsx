import { cn } from "@/lib/cn";

const STAR_PATH =
  "M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z";

export function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

const STAR_LABEL = ["1 estrella", "2 estrellas", "3 estrellas", "4 estrellas", "5 estrellas"];

/** Selector de 1 a 5 estrellas con radios nativos: flechas del teclado incluidas. */
export function StarRatingInput({
  name,
  value,
  onChange,
  error,
}: {
  name: string;
  value: number;
  onChange: (stars: number) => void;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-sm font-medium">Calificación</legend>
      <div className="mt-1 flex gap-0.5">
        {STAR_LABEL.map((label, index) => {
          const stars = index + 1;
          return (
            <label
              key={label}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-control text-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary"
            >
              <input
                type="radio"
                name={name}
                value={stars}
                checked={value === stars}
                onChange={() => onChange(stars)}
                aria-label={label}
                className="sr-only"
              />
              <StarIcon
                filled={stars <= value}
                className={cn("h-7 w-7", stars > value && "text-line-strong")}
              />
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={`${name}-error`} className="mt-1 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
