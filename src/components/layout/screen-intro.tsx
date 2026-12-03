export function ScreenIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-8 md:py-12">
      {eyebrow ? <p className="text-sm font-bold text-primary">{eyebrow}</p> : null}
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-xl text-muted">{description}</p>
    </div>
  );
}
