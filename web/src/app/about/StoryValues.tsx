const values = [
  {
    title: "Craftsmanship",
    description: "Attention to every cut, seam and finishing detail.",
    icon: (
      <>
        <path d="M4 28 21 5c2.4-3 5.7-3.7 6.8-2.5s.5 4.4-2.4 7L4 28Z" />
        <path d="m21 9 3.2-3.4M21 9C13 2 5 4 8 13c2.5 7.7 18 18.4 20 8" />
      </>
    ),
  },
  {
    title: "Individuality",
    description: "Clothing designed around personal style and measurements.",
    icon: (
      <>
        <path d="M4 16a12 12 0 0 1 24 0" />
        <path d="M8 24c-.7-3.6-.5-6-.5-8a8.5 8.5 0 0 1 17 0c0 2.6.1 6.3-1 10" />
        <path d="M12 28c-1.2-4.6-1-8.7-1-12a5 5 0 0 1 10 0c0 3.6.1 8.2-1.4 13" />
        <path d="M16 16c0 4.5-.6 9.1 0 14" />
      </>
    ),
  },
  {
    title: "African Identity",
    description: "Contemporary designs inspired by African culture and expression.",
    icon: (
      <>
        <path d="m16 2 14 14-14 14L2 16Zm0 7 7 7-7 7-7-7Z" />
        <path d="m3 3 4 4m18 18 4 4M3 29l4-4M25 7l4-4" />
      </>
    ),
  },
  {
    title: "Reliability",
    description: "Consistent care from individual garments to large production orders.",
    icon: (
      <>
        <circle cx="16" cy="16" r="13.5" />
        <path d="m9.5 16 4.5 5 9-10" />
      </>
    ),
  },
];

export function StoryValues() {
  return (
    <ol>
      {values.map(({ title, description, icon }, index) => (
        <li
          key={title}
          className="relative grid grid-cols-[2.25rem_1fr_1.5rem] items-center gap-y-1 py-4 md:min-h-20 md:grid-cols-[10%_34.5%_48%_7.5%] md:py-5 lg:min-h-22"
        >
          <span data-reveal="rule" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-sise-black/15" />
          {index === values.length - 1 && (
            <span data-reveal="rule" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-sise-black/15" />
          )}
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-none text-sise-orange italic md:text-3xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-2xl leading-tight font-medium lg:text-3xl">
            {title}
          </h3>
          <p className="col-span-2 col-start-2 text-sm leading-relaxed text-sise-muted md:col-span-1 md:col-start-3 lg:text-base">
            {description}
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="col-start-3 row-start-1 size-6 justify-self-end md:col-start-4 md:justify-self-center lg:size-7"
          >
            {icon}
          </svg>
        </li>
      ))}
    </ol>
  );
}
