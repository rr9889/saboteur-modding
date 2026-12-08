import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { categories, listings, type Category, type ModListing } from "@/data/mods";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All mods">("All mods");
  const [open, setOpen] = useState<string | null>(null);
  const counts = useMemo(() => Object.fromEntries(categories.map((name) => [
    name, listings.filter((item) => item.category === name).length,
  ])), []);
  const shown = useMemo(() => listings.filter((item) => {
    const matchesCategory = category === "All mods" || item.category === category;
    const text = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [query, category]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 border-b border-border pb-6">
          <h1 className="font-display text-4xl leading-tight font-medium uppercase sm:text-5xl">
            The Saboteur <span className="text-brass">Central Mod Hub</span>
          </h1>
        </header>
        <div className="hub-layout">
          <aside aria-label="Mod categories">
            <h2 className="mb-3 font-display text-lg uppercase">Categories</h2>
            <select aria-label="Category" value={category}
              onChange={(event) => setCategory(event.target.value as Category | "All mods")}
              className="mb-5 min-h-11 w-full rounded-sm border border-border bg-surface px-3 text-fg lg:hidden">
              <option value="All mods">All mods ({listings.length})</option>
              {categories.map((name) => <option key={name} value={name}>{name} ({counts[name]})</option>)}
            </select>
            <nav aria-label="Categories" className="hidden flex-col lg:flex">
              {["All mods" as const, ...categories].map((name) => (
                <button key={name} type="button" aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`category-button ${category === name ? "category-active" : ""}`}>
                  <span>{name}</span>
                  <span className="shrink-0 text-muted">({name === "All mods" ? listings.length : counts[name]})</span>
                </button>
              ))}
            </nav>
          </aside>
          <main className="min-w-0">
            <label className="relative mb-6 block">
              <span className="sr-only">Search mods</span>
              <Search className="pointer-events-none absolute top-3 left-3 size-5 text-muted" aria-hidden />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
                placeholder="Search mods"
                className="h-11 w-full rounded-sm border border-border bg-surface pr-3 pl-11 text-fg placeholder:text-muted focus:border-accent focus:outline-none" />
            </label>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl uppercase">{category}</h2>
              <span aria-live="polite" className="text-sm text-muted">{shown.length} {shown.length === 1 ? "mod" : "mods"}</span>
            </div>
            <div className="flex flex-col gap-4">
              {shown.length ? shown.map((item) => (
                <ListingCard key={item.id} item={item} open={open === item.id}
                  onToggle={() => setOpen(open === item.id ? null : item.id)} />
              )) : <p className="border border-border bg-surface p-6 text-muted">No mods found.</p>}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function ListingCard({ item, open, onToggle }: {
  item: ModListing; open: boolean; onToggle: () => void;
}) {
  return (
    <article className="rounded-sm border border-border bg-surface p-5">
      <p className="mb-2 text-sm text-brass">{item.category}</p>
      <h3 className="font-display text-2xl font-medium">{item.title}</h3>
      <p className="mt-2 text-muted">{item.summary}</p>
      <button type="button" onClick={onToggle} aria-expanded={open}
        aria-controls={`details-${item.id}`}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-fg hover:text-brass">
        {open ? "Less" : "Details"}
        <ChevronDown className={`size-4 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && <div id={`details-${item.id}`} className="mt-2 border-t border-border pt-4 text-sm text-muted">
        <p>{item.detail}</p>
        {item.caution && <p className="mt-2 text-brass">{item.caution}</p>}
      </div>}
    </article>
  );
}
