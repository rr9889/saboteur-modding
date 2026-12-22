import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Download as DownloadIcon, Search } from "lucide-react";
import { categories, listings, type Category, type Download, type ModListing } from "@/data/mods";
import { categoryName, listingRu, missingText, ui, type Locale } from "@/lib/i18n";
import { RequestForm } from "@/components/request-form";
import { ModDetails } from "@/components/mod-details";

export const Route = createFileRoute("/")({ component: Home });

const BASE = import.meta.env.BASE_URL;

// Game icons (sabotage supplies) shown beside each category.
const categoryIcon: Record<Category, string> = {
  "Gameplay & Overhauls": "gameplay", "Cheats & Saves": "cheats", "Weapons & Combat": "weapons",
  "Characters & Clothing": "characters", "World & Environment": "world", Vehicles: "vehicles",
  "Visuals & Graphics": "visuals", Audio: "audio", Interface: "interface",
  "Fixes & Performance": "fixes", "Tools & Resources": "tools",
};

function CategoryIcon({ name }: { name: Category | "All mods" }) {
  const src = name === "All mods" ? `${BASE}art/fleur.webp` : `${BASE}art/icons/${categoryIcon[name]}.webp`;
  return <img src={src} alt="" aria-hidden="true" className="category-icon" />;
}

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All mods">("All mods");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  // Details window <-> the URL hash, so an open window can be shared as a link.
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => {
      const request = isRequestHash(window.location.hash);
      setRequestOpen(request);
      setOpenId(request ? null : listingFromHash(window.location.hash)?.id ?? null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const openDetails = (id: string) => {
    setOpenId(id);
    window.history.replaceState(null, "", `#${id}`);
  };
  const closeDetails = () => {
    setOpenId(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };
  const openItem = listings.find((item) => item.id === openId);
  const openRequest = () => {
    setOpenId(null);
    setRequestOpen(true);
    window.history.replaceState(null, "", `#${REQUEST_HASH}`);
  };
  const closeRequest = () => {
    setRequestOpen(false);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };
  const [locale, setLocale] = useState<Locale>("en");
  const t = ui[locale];
  // Remember the language between visits (the static page always starts in English).
  useEffect(() => {
    const saved = window.localStorage.getItem("locale");
    if (saved === "ru") setLocale("ru");
  }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  // Fade the page out, swap the language, fade back in: no jump while the text changes.
  const [fading, setFading] = useState(false);
  const chooseLocale = (code: Locale) => {
    if (code === locale) return;
    window.localStorage.setItem("locale", code);
    setFading(true);
    window.setTimeout(() => {
      setLocale(code);
      requestAnimationFrame(() => setFading(false));
    }, 160);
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
    <div className="hub-page min-h-screen text-fg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button type="button" onClick={openRequest} className="request-button">
            <img src={`${BASE}art/mail.webp`} alt="" aria-hidden="true" className="request-icon" />
            <span className={`locale-fade ${fading ? "is-fading" : ""}`}>{t.request}</span>
          </button>
          <div role="group" aria-label={t.language} className="lang-switch">
            {(["ru", "en"] as const).map((code) => (
              <button key={code} type="button" aria-pressed={locale === code} onClick={() => chooseLocale(code)}
                lang={code} className={locale === code ? "lang-active" : ""}>
                <img src={`${BASE}art/flag-${code}.webp`} alt="" aria-hidden="true" className="lang-flag" />
                <span>{code === "ru" ? "RU" : "ENG"}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Loads the Cyrillic letters of both fonts up front, so switching to RU does not swap fonts mid-view. */}
        <span aria-hidden="true" className="font-warm">Жж <span className="font-display">Жж</span></span>
        {requestOpen && <RequestForm locale={locale} onClose={closeRequest} />}
        {openItem && <ModDetails item={openItem} locale={locale} onClose={closeDetails}
          downloads={<Downloads item={openItem} locale={locale} />} />}
        <div className={`locale-fade ${fading ? "is-fading" : ""}`}>
        <header className="hub-header mb-8">
          <h1 className="hub-title">
            <img src={`${BASE}art/logo.webp`} alt="The Saboteur" className="hub-logo" />
            <span className="font-display uppercase">Modding</span>
          </h1>
          <p className="hub-subtitle">{t.subtitle}</p>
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
                    <span className="flex items-center gap-2"><CategoryIcon name={name} />{label(name)}</span>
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
              <h2 className="brush-heading flex items-center gap-3 font-display text-2xl uppercase"><CategoryIcon name={category} />{label(category)}</h2>
              <span aria-live="polite" className="text-sm text-muted">{t.modCount(shown.length)}</span>
            </div>
            <div className="card-grid">
              {shown.length ? shown.map((item) => <ListingCard key={item.id} item={item} locale={locale} onOpen={() => openDetails(item.id)} />)
                : <p className="no-mods"><img src={`${BASE}art/alert.webp`} alt="" aria-hidden="true" />{t.noMods}</p>}
            </div>
          </main>
        </div>
        </div>
      </div>
      <footer className="hub-footer" aria-hidden="true">
        <img src={`${BASE}art/fleur.webp`} alt="" className="hub-footer-fleur" />
      </footer>
    </div>
  );
}

function Downloads({ item, locale }: { item: ModListing; locale: Locale }) {
  if (item.download) return <DownloadButton store={locale === "ru" ? "Скачать" : "Download"} download={item.download} locale={locale} />;
  return (
    <>
      {item.gog && <DownloadButton store="GOG" download={item.gog} locale={locale} />}
      {item.steam && <DownloadButton store="Steam" download={item.steam} locale={locale} />}
    </>
  );
}

/** "#requestamod" opens the Request a Mod window (also "#request-a-mod", any case). */
const REQUEST_HASH = "requestamod";
function isRequestHash(hash: string) {
  return hash.replace(/^#/, "").toLowerCase().replace(/[^a-z]/g, "") === REQUEST_HASH;
}

/** "#knowledge-base", or the title as typed ("#Reverse-Engineering Knowledge Base & MCP Server"). */
function listingFromHash(hash: string) {
  let key = hash.replace(/^#/, "");
  try { key = decodeURIComponent(key); } catch { /* keep as typed */ }
  const slug = (text: string) => text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "");
  if (!key) return undefined;
  return listings.find((item) => item.id === key)
    ?? listings.find((item) => slug(item.title) === slug(key) || slug(item.id) === slug(key));
}

function ListingCard({ item, locale, onOpen }: { item: ModListing; locale: Locale; onOpen: () => void }) {
  const ru = locale === "ru" ? listingRu[item.id] : undefined;
  const summary = ru?.summary ?? item.summary;
  return (
    <article className="mod-card"
      onClick={(event) => { if (!(event.target as HTMLElement).closest("a, button, [aria-disabled]")) onOpen(); }}>
      <div className="mod-preview mod-preview-empty" aria-hidden="true" />
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 flex items-center gap-2 text-sm text-khaki"><CategoryIcon name={item.category} />{categoryName(item.category, locale)}</p>
        <h3 className="font-display text-2xl font-medium">
          <a href={`#${item.id}`} className="card-title-button" aria-haspopup="dialog"
            onClick={(event) => { event.preventDefault(); onOpen(); }}>{item.title}</a>
        </h3>
        <p className="mt-3 text-muted">{summary}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <Downloads item={item} locale={locale} />
        </div>
      </div>
    </article>
  );
}

const storeLogo: Record<string, string> = { GOG: "gog.webp", Steam: "steam.svg" };

function DownloadButton({ store, download, locale }: { store: string; download: Download; locale: Locale }) {
  // Available: red. Not available: greyed out with the game's padlock.
  const logo = storeLogo[store];
  const mark = logo ? <img src={`${BASE}art/${logo}`} alt="" aria-hidden="true" className="store-logo" /> : null;
  if ("url" in download) {
    return (
      <a href={download.url} className="dl-button dl-primary" target="_blank" rel="noopener noreferrer">
        {mark ?? <DownloadIcon className="size-4" aria-hidden />}
        {store}
        {mark && <DownloadIcon className="size-4 opacity-80" aria-hidden />}
      </a>
    );
  }
  return (
    <span className="dl-button dl-disabled" aria-disabled="true" title={missingText(download.missing, locale)}>
      {mark}
      {store}
      <img src={`${BASE}art/lock.webp`} alt="" aria-hidden="true" className="lock-icon" />
    </span>
  );
}
