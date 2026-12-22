import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Download as DownloadIcon, Plus, Search } from "lucide-react";
import { categories, listings, type Category, type Download, type ModListing } from "@/data/mods";
import { categoryName, listingRu, missingText, ui, type Locale } from "@/lib/i18n";
import { RequestForm } from "@/components/request-form";

export const Route = createFileRoute("/")({ component: Home });

const BASE = import.meta.env.BASE_URL;

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All mods">("All mods");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>("en");
  const t = ui[locale];
  // Remember the language between visits (the static page always starts in English).
  useEffect(() => {
    const saved = window.localStorage.getItem("locale");
    if (saved === "ru") setLocale("ru");
  }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const chooseLocale = (code: Locale) => {
    setLocale(code);
    window.localStorage.setItem("locale", code);
  };
  const label = (name: Category | "All mods") => (name === "All mods" ? t.allMods : categoryName(name, locale));
  const counts = useMemo(() => Object.fromEntries(categories.map((name) => [
    name, listings.filter((item) => item.category === name).length,
  ])), []);
  const shown = useMemo(() => listings.filter((item) => {
    const matchesCategory = category === "All mods" || item.category === category;
    const ru = listingRu[item.id];
    const text = `${item.title} ${item.summary} ${item.category} ${ru?.summary ?? ""} ${categoryName(item.category, "ru")}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [query, category]);

  const pick = (name: Category | "All mods") => {
    setCategory(name);
    setCategoriesOpen(false);
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button type="button" onClick={() => setRequestOpen(true)} className="request-button">
            <Plus className="size-4" aria-hidden />
            {t.request}
          </button>
          <div role="group" aria-label={t.language} className="lang-switch">
            {(["ru", "en"] as const).map((code) => (
              <button key={code} type="button" aria-pressed={locale === code} onClick={() => chooseLocale(code)}
                lang={code} className={locale === code ? "lang-active" : ""}>
                {code === "ru" ? "RU" : "ENG"}
              </button>
            ))}
          </div>
        </div>
        {requestOpen && <RequestForm locale={locale} onClose={() => setRequestOpen(false)} />}
        <header className="hub-header mb-8 pb-6">
          <h1 className="font-display text-4xl leading-tight font-semibold uppercase sm:text-5xl">
            Saboteur <span className="text-accent-bright">Modding</span>
          </h1>
          <p className="mt-2 text-muted">{t.subtitle}</p>
        </header>
        <div className="hub-layout">
          <aside aria-label="Mod categories">
            <button type="button" aria-expanded={categoriesOpen} aria-controls="category-list"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="category-toggle">
              <span className="font-display text-lg uppercase">{t.categories}</span>
              <span className="flex min-w-0 items-center gap-2 text-sm text-khaki">
                <span className="truncate">{label(category)}</span>
                <ChevronDown className={`size-4 shrink-0 transition-transform ${categoriesOpen ? "rotate-180" : ""}`} aria-hidden />
              </span>
            </button>
            {categoriesOpen && (
              <nav id="category-list" aria-label="Categories" className="mt-2 flex flex-col border border-border bg-surface">
                {["All mods" as const, ...categories].map((name) => (
                  <button key={name} type="button" aria-pressed={category === name}
                    onClick={() => pick(name)}
                    className={`category-button ${category === name ? "category-active" : ""}`}>
                    <span>{label(name)}</span>
                    <span className="shrink-0 text-muted">({name === "All mods" ? listings.length : counts[name]})</span>
                  </button>
                ))}
              </nav>
            )}
          </aside>
          <main className="min-w-0">
            <label className="relative mb-6 block">
              <span className="sr-only">{t.search}</span>
              <Search className="pointer-events-none absolute top-3 left-3 size-5 text-muted" aria-hidden />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
                placeholder={t.search}
                className="h-11 w-full rounded-sm border border-border bg-surface pr-3 pl-11 text-fg placeholder:text-muted focus:border-accent focus:outline-none" />
            </label>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl uppercase">{label(category)}</h2>
              <span aria-live="polite" className="text-sm text-muted">{t.modCount(shown.length)}</span>
            </div>
            <div className="card-grid">
              {shown.length ? shown.map((item) => <ListingCard key={item.id} item={item} locale={locale} />)
                : <p className="border border-border bg-surface p-6 text-muted">{t.noMods}</p>}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function ListingCard({ item, locale }: { item: ModListing; locale: Locale }) {
  const ru = locale === "ru" ? listingRu[item.id] : undefined;
  const summary = ru?.summary ?? item.summary;
  const caution = item.caution ? (ru?.caution ?? item.caution) : undefined;
  const alt = ru?.imageAlt ?? item.imageAlt ?? item.title;
  return (
    <article className="mod-card">
      {item.image ? (
        <img src={`${BASE}previews/${item.image}`} alt={alt}
          loading="lazy" className="mod-preview" />
      ) : (
        <div className="mod-preview mod-preview-empty" role="img" aria-label={`${item.title}: no preview image yet`}>
          <span className="font-display text-2xl uppercase">{item.title}</span>
          <span className="text-xs tracking-widest text-muted uppercase">{ui[locale].noPreview}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-sm text-khaki">{categoryName(item.category, locale)}</p>
        <h3 className="font-display text-2xl font-medium">{item.title}</h3>
        <p className="mt-1 text-xs tracking-wide text-muted uppercase">v{item.version} · {item.lang} · {item.license}</p>
        <p className="mt-3 text-muted">{summary}</p>
        {caution && <p className="mt-2 text-sm text-khaki">{caution}</p>}
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <DownloadButton store="GOG" download={item.gog} locale={locale} primary />
          <DownloadButton store="Steam" download={item.steam} locale={locale} />
        </div>
      </div>
    </article>
  );
}

function DownloadButton({ store, download, locale, primary = false }: {
  store: string; download: Download; locale: Locale; primary?: boolean;
}) {
  if ("url" in download) {
    return (
      <a href={download.url} className={primary ? "dl-button dl-primary" : "dl-button dl-secondary"}
        target="_blank" rel="noopener noreferrer">
        <DownloadIcon className="size-4" aria-hidden />
        {store}
      </a>
    );
  }
  return (
    <span className="dl-button dl-disabled" aria-disabled="true" title={missingText(download.missing, locale)}>
      {store}: {missingText(download.missing, locale)}
    </span>
  );
}
