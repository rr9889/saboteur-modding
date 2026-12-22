import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, GitBranch, Link as LinkIcon, X } from "lucide-react";
import type { ModListing } from "@/data/mods";
import { categoryName, listingRu, type Locale } from "@/lib/i18n";

const BASE = import.meta.env.BASE_URL;

const text = {
  en: {
    close: "Close", author: "Author", released: "Released", version: "Version", works: "Works with",
    language: "Language", licence: "Licence", size: "Download size", requires: "Requires",
    history: "Version history", commits: (n: number) => `${n} ${n === 1 ? "commit" : "commits"}`,
    source: "Source code", copy: "Copy link", copied: "Link copied", prev: "Previous", next: "Next", slide: (i: number, n: number) => `${i} of ${n}`,
  },
  ru: {
    close: "Закрыть", author: "Автор", released: "Выпуск", version: "Версия", works: "Работает с",
    language: "Язык", licence: "Лицензия", size: "Размер", requires: "Требуется",
    history: "История версий", commits: (n: number) => `${n} коммит${n % 10 === 1 && n % 100 !== 11 ? "" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "а" : "ов"}`,
    source: "Исходный код", copy: "Копировать ссылку", copied: "Ссылка скопирована", prev: "Назад", next: "Вперёд", slide: (i: number, n: number) => `${i} из ${n}`,
  },
} as const;

const worksRu: Record<string, string> = {
  "GOG & Steam": "GOG и Steam", "GOG executable": "exe-файл GOG", "Ultimate ASI Loader (included)": "Ultimate ASI Loader (в комплекте)",
};
const tr = (value: string, locale: Locale) => (locale === "ru" ? (worksRu[value] ?? value) : value);

function formatDate(iso: string, locale: Locale) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(locale === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** Compact details window: media, downloads, specs and version history. */
export function ModDetails({ item, locale, onClose, downloads }: {
  item: ModListing; locale: Locale; onClose: () => void; downloads: ReactNode;
}) {
  const t = text[locale];
  const closeRef = useRef<HTMLButtonElement>(null);
  const [slide, setSlide] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${item.id}`;
    try { await navigator.clipboard.writeText(url); } catch { window.prompt(t.copy, url); return; }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  const media = item.media ?? [];
  const summary = (locale === "ru" ? listingRu[item.id]?.summary : undefined) ?? item.summary;
  const first = item.releases?.[item.releases.length - 1];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (media.length > 1 && event.key === "ArrowRight") setSlide((s) => (s + 1) % media.length);
      if (media.length > 1 && event.key === "ArrowLeft") setSlide((s) => (s - 1 + media.length) % media.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, media.length]);

  const specs: Array<[string, string | undefined]> = [
    [t.author, item.author],
    [t.released, first ? formatDate(first.date, locale) : undefined],
    [t.version, item.version],
    [t.works, tr(item.works, locale)],
    [t.language, item.lang],
    [t.licence, item.license],
    [t.size, item.size],
    [t.requires, item.requires ? tr(item.requires, locale) : undefined],
  ];
  const current = media[slide];

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="details-title" className="modal-panel details-panel">
        <div className="details-media">
          {current?.type === "video" ? (
            <video key={current.src} src={`${BASE}previews/${current.src}`} controls muted playsInline className="details-media-item" />
          ) : current ? (
            <img key={current.src} src={`${BASE}previews/${current.src}`} alt="" className="details-media-item" />
          ) : (
            <div className="details-media-item mod-preview-empty" aria-hidden="true" />
          )}
          {media.length > 1 && (
            <>
              <button type="button" className="media-nav media-prev" aria-label={t.prev}
                onClick={() => setSlide((slide - 1 + media.length) % media.length)}><img src={`${BASE}art/arrow-left.webp`} alt="" aria-hidden="true" /></button>
              <button type="button" className="media-nav media-next" aria-label={t.next}
                onClick={() => setSlide((slide + 1) % media.length)}><img src={`${BASE}art/arrow-right.webp`} alt="" aria-hidden="true" /></button>
              <div className="media-dots" aria-label={t.slide(slide + 1, media.length)}>
                {media.map((m, i) => (
                  <button key={m.src} type="button" aria-label={t.slide(i + 1, media.length)} aria-current={i === slide}
                    className={i === slide ? "is-active" : ""} onClick={() => setSlide(i)} />
                ))}
              </div>
            </>
          )}
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className="details-close"><X className="size-5" /></button>
        </div>
        <div className="p-5">
          <p className="text-sm text-khaki">{categoryName(item.category, locale)}</p>
          <div className="flex items-start justify-between gap-3">
            <h2 id="details-title" className="font-display text-2xl font-medium">{item.title}</h2>
            <button type="button" onClick={copyLink} className="details-copy" aria-live="polite"
              title={copied ? t.copied : t.copy} aria-label={copied ? t.copied : t.copy}>
              {copied ? <Check className="size-4" aria-hidden /> : <LinkIcon className="size-4" aria-hidden />}
              <span>{copied ? t.copied : t.copy}</span>
            </button>
          </div>
          <p className="mt-2 text-muted">{summary}</p>
          <div className="mt-4 flex flex-wrap gap-3">{downloads}</div>
          <dl className="details-specs">
            {specs.filter(([, v]) => v).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {(item.repo || item.releases?.length) && (
            <div className="details-vcs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm uppercase tracking-wider text-khaki">{t.history}</span>
                {item.repo && (
                  <a href={item.repo} target="_blank" rel="noopener noreferrer" className="details-repo">
                    <GitBranch className="size-4" aria-hidden />
                    {item.repo.replace("https://github.com/", "")}
                    {item.commits ? <span className="text-muted"> · {t.commits(item.commits)}</span> : null}
                  </a>
                )}
              </div>
              {item.releases?.length ? (
                <ol className="details-releases">
                  {item.releases.map((r) => (
                    <li key={r.tag}>
                      <code>{r.tag}</code>
                      <span>{formatDate(r.date, locale)}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
