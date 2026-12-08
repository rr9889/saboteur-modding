import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Box,
  Compass,
  Drama,
  EyeOff,
  Hand,
  MapPin,
  Search,
  Terminal,
} from "lucide-react";
import { languages, listings, type Lang, type ModListing } from "@/data/mods";

export const Route = createFileRoute("/")({ component: Home });

const marks: Record<string, typeof Box> = {
  "level-editor": Box,
  sabse: Terminal,
  outfit: Drama,
  bodydrag: Hand,
  face: EyeOff,
  tourism: MapPin,
  scout: Compass,
};

function Home() {
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<Lang | "All">("All");
  const [open, setOpen] = useState<string | null>("level-editor");
  const [will, setWill] = useState<"occupied" | "liberated">("occupied");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listings.filter((item) => {
      if (lang !== "All" && item.lang !== lang) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.lang.toLowerCase().includes(q)
      );
    });
  }, [query, lang]);

  function setTheme(next: "occupied" | "liberated") {
    setWill(next);
    document.documentElement.dataset.will = next;
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto flex w-full max-w-5xl flex-col px-4 py-6 sm:px-6">
        <header className="mb-8 border-b border-border pb-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-sm tracking-[0.28em] text-accent uppercase">
              The Saboteur · 2009
            </p>
            <div className="flex rounded-sm border border-border p-1">
              <ThemeButton
                active={will === "occupied"}
                label="Occupied"
                onClick={() => setTheme("occupied")}
              />
              <ThemeButton
                active={will === "liberated"}
                label="Liberated"
                onClick={() => setTheme("liberated")}
              />
            </div>
          </div>
          <h1 className="font-display text-5xl leading-none font-medium text-fg uppercase sm:text-6xl">
            Workshop
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Source listings for mods, tools, and notes. Same card shelf as a
            personal downloads page — ink, paper, and one red. No retail game
            files.
          </p>
        </header>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search listings</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or language"
              className="h-11 w-full rounded-sm border border-border bg-surface pr-3 pl-10 text-sm text-fg outline-none placeholder:text-muted focus:border-accent"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Language">
            {languages.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={lang === name}
                onClick={() => setLang(name)}
                className={
                  "h-11 rounded-sm border px-3 text-sm tracking-wide uppercase " +
                  (lang === name
                    ? "border-accent bg-accent text-fg"
                    : "border-border bg-chip text-muted")
                }
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-3 font-display text-sm tracking-widest text-brass uppercase">
          {shown.length} {shown.length === 1 ? "listing" : "listings"}
        </p>

        <main className="flex flex-col gap-4">
          {shown.length === 0 ? (
            <p className="rounded-sm border border-border bg-surface px-4 py-8 text-center text-muted">
              Nothing under that filter.
            </p>
          ) : (
            shown.map((item) => (
              <ListingCard
                key={item.id}
                item={item}
                open={open === item.id}
                onToggle={() => setOpen(open === item.id ? null : item.id)}
              />
            ))
          )}
        </main>

        <footer className="mt-10 border-t border-border pt-4 text-sm text-muted">
          The Saboteur is a 2009 Pandemic Studios / EA title. This shelf only
          describes workshop source and notes.
        </footer>
      </div>
    </div>
  );
}

function ThemeButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        "h-9 px-3 font-display text-sm tracking-widest uppercase " +
        (active ? "bg-accent text-fg" : "text-muted")
      }
    >
      {label}
    </button>
  );
}

function ListingCard({
  item,
  open,
  onToggle,
}: {
  item: ModListing;
  open: boolean;
  onToggle: () => void;
}) {
  const Mark = marks[item.id] ?? Box;
  return (
    <article className="overflow-hidden rounded-sm border border-border bg-surface">
      <div className="grid items-center md:grid-cols-[11rem_1fr]">
        <div className="flex items-center justify-center border-b border-border bg-bg py-8 md:h-full md:border-r md:border-b-0">
          <span className="flex size-20 items-center justify-center rounded-sm border border-border bg-chip text-accent">
            <Mark className="size-9" strokeWidth={1.5} aria-hidden />
          </span>
        </div>
        <div className="px-5 py-5">
          <h2 className="font-display text-2xl leading-none font-medium uppercase">
            {item.title}
          </h2>
          <p className="mt-3 text-base text-fg">{item.summary}</p>
          <p className="mt-3 text-sm">
            <span className="text-accent">Version: </span>
            <span className="text-brass">{item.version}</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            {item.lang} · {item.license}
            <br />
            Updated: {item.updated}
          </p>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            className="mt-4 inline-flex h-11 items-center rounded-sm bg-accent px-4 font-display text-sm tracking-widest text-fg uppercase"
          >
            {open ? "Hide brief" : "Read brief"}
          </button>
          {open ? (
            <div className="mt-4 border-t border-border pt-4 text-sm text-muted">
              <p className="text-fg">{item.detail}</p>
              <p className="mt-2">
                Status: <span className="text-brass">{item.status}</span>
              </p>
              {item.caution ? (
                <p className="mt-2 text-accent">{item.caution}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
