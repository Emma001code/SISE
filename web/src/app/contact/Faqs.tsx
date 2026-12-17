"use client";

import { useEffect, useId, useRef, useState } from "react";
import { categories, questions, type Category, type Faq } from "./questions";

const quickAnswers = questions.filter((item) => item.quickQuestion);

type AccordionProps = {
  items: Faq[];
  expanded: string | null;
  onChange: (id: string | null) => void;
  quick?: boolean;
};

function Accordion({ items, expanded, onChange, quick }: AccordionProps) {
  const prefix = useId();
  const Heading = quick ? "h3" : "h2";

  return (
    <div data-sequence="list" className="group divide-y divide-sise-black/15 border-y border-sise-black/15">
      {items.map(({ id, question, quickQuestion, answer }) => {
        const open = expanded === id;
        const panelId = `${prefix}-${id}`;
        return (
          <div key={id} id={quick ? undefined : id} className="scroll-mt-24">
            <Heading>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onChange(open ? null : id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base leading-snug transition-colors hover:text-sise-orange focus-visible:outline-sise-orange lg:py-5 lg:text-lg"
              >
                {quick ? quickQuestion : question}
                <svg
                  aria-hidden="true"
                  className="size-5 shrink-0 text-sise-orange"
                  viewBox="0 0 20 20"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 10h12" />
                  <path
                    d="M10 4v12"
                    className={`origin-center motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-90 scale-y-0" : ""}`}
                  />
                </svg>
              </button>
            </Heading>
            {/* Avoid shifting the linked question under the sticky header as the previous answer closes. */}
            <div
              id={panelId}
              aria-hidden={!open}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 group-has-[:target]:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 leading-relaxed text-sise-muted sm:pr-8">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function QuickAnswers() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <Accordion
      quick
      items={quickAnswers}
      expanded={expanded}
      onChange={setExpanded}
    />
  );
}

export function FaqBrowser() {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All Questions");
  // Undefined opens the first matching result. Null means the user closed it.
  const [expanded, setExpanded] = useState<string | null>();

  useEffect(() => {
    function showSizeGuide() {
      if (window.location.hash === "#measurements") {
        setCategory("All Questions");
        setQuery("");
        setExpanded("measurements");
      }
    }
    showSizeGuide();
    window.addEventListener("hashchange", showSizeGuide);
    return () => window.removeEventListener("hashchange", showSizeGuide);
  }, []);

  useEffect(() => {
    // A previous search may have removed the target before the link was followed.
    if (expanded === "measurements" && window.location.hash === "#measurements") {
      document.getElementById("measurements")?.scrollIntoView({ behavior: "instant" });
    }
  }, [expanded]);

  function selectQuestion(id?: string | null) {
    if (window.location.hash === "#measurements") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setExpanded(id);
  }

  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = questions.filter((item) => {
    if (category !== "All Questions" && category !== item.category) return false;
    const text = `${item.question} ${item.answer}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  function resetFilters() {
    setCategory("All Questions");
    setQuery("");
    selectQuestion();
    search.current?.focus();
  }

  return (
    <>
      <label className="mx-auto mt-5 flex max-w-lg items-center gap-3 rounded-full border border-sise-black/30 px-5 focus-within:border-sise-orange focus-within:ring-1 focus-within:ring-sise-orange">
        <svg
          aria-hidden="true"
          className="size-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          ref={search}
          type="search"
          aria-label="Search for a question"
          placeholder="Search for a question..."
          className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-sise-muted"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            selectQuestion();
          }}
        />
      </label>
      <div className="mt-7 grid gap-y-6 text-left md:mt-11 md:grid-cols-[27%_minmax(0,1fr)] md:gap-x-[3.5%]">
        <div
          data-sequence="list"
          role="group"
          aria-label="FAQ categories"
          className="flex min-w-0 gap-5 overflow-x-auto md:flex-col md:gap-0 md:self-start md:overflow-visible"
        >
          {categories.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={name === category}
              onClick={() => {
                setCategory(name);
                selectQuestion();
              }}
              className="flex min-h-11 shrink-0 cursor-pointer items-center text-left text-sm whitespace-nowrap transition-colors hover:text-sise-orange focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sise-orange aria-pressed:font-semibold aria-pressed:text-sise-orange max-md:border-b-2 max-md:border-sise-black/15 max-md:aria-pressed:border-sise-orange md:gap-4 md:py-2 md:whitespace-normal md:before:h-5 md:before:w-0.5 md:before:shrink-0 md:before:bg-sise-black/15 md:aria-pressed:before:bg-sise-orange lg:text-base"
            >
              {name}
            </button>
          ))}
        </div>
        <div>
          <p className="sr-only" role="status">
            {matches.length} {matches.length === 1 ? "question" : "questions"} found
          </p>
          {matches.length ? (
            <Accordion
              items={matches}
              expanded={expanded === undefined ? matches[0].id : expanded}
              onChange={selectQuestion}
            />
          ) : (
            <div className="border-t border-sise-black/15 py-8">
              <p>No questions match your search in this category.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 cursor-pointer font-medium underline decoration-sise-orange underline-offset-4"
              >
                Clear search and show all questions
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
