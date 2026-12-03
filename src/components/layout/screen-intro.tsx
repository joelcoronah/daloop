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
    <div className="mx-auto w-full max-w-lg px-4 py-6 md:max-w-xl md:px-8 md:py-10">
      {eyebrow ? <p className="text-sm font-bold text-primary">{eyebrow}</p> : null}
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h1>
      <p className="mt-3 max-w-xl text-muted">{description}</p>
    </div>
  );
}
