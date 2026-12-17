type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-20 md:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
        Coming in the next build step
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-sise-muted">
        {description}
      </p>
    </main>
  );
}
