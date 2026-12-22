import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import type { Locale } from "@/lib/i18n";

// The site is static (GitHub Pages), so requests are relayed by FormSubmit (formsubmit.co) to this address.
// The first submission makes FormSubmit email the owner an activation link; requests arrive after it is confirmed.
const REQUEST_EMAIL = "reeserayven98@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${REQUEST_EMAIL}`;

const text = {
  en: {
    title: "Request a Mod",
    intro: "Tell us which mod you would like to see listed. Your request is sent by email.",
    modName: "Mod name",
    link: "Link (Nexus, ModDB, GitHub...)",
    version: "Game version",
    both: "Both",
    details: "What it does / why it should be added",
    email: "Your email (optional, for a reply)",
    send: "Send request",
    sending: "Sending...",
    cancel: "Cancel",
    close: "Close",
    thanks: "Thank you! Your request was sent.",
    failed: "The request could not be sent. You can email it instead:",
  },
  ru: {
    title: "Предложить мод",
    intro: "Расскажите, какой мод вы хотите видеть в списке. Запрос будет отправлен по электронной почте.",
    modName: "Название мода",
    link: "Ссылка (Nexus, ModDB, GitHub...)",
    version: "Версия игры",
    both: "Обе",
    details: "Что делает мод и почему его стоит добавить",
    email: "Ваш email (необязательно, для ответа)",
    send: "Отправить запрос",
    sending: "Отправка...",
    cancel: "Отмена",
    close: "Закрыть",
    thanks: "Спасибо! Ваш запрос отправлен.",
    failed: "Не удалось отправить запрос. Вы можете написать на почту:",
  },
} as const;

export function RequestForm({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const t = text[locale];
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (data._honey) return; // bots fill the hidden field
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Saboteur Modding - mod request: ${String(data.mod_name ?? "")}`,
          _template: "table",
          language: locale,
        }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="request-title" className="modal-panel">
        <div className="flex items-start justify-between gap-4">
          <h2 id="request-title" className="font-display text-2xl uppercase">{t.title}</h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="grid size-11 place-items-center text-muted hover:text-fg">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {state === "sent" ? (
          <div className="mt-4">
            <p>{t.thanks}</p>
            <button type="button" onClick={onClose} className="request-button mt-6">{t.close}</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <p className="mt-2 text-sm text-muted">{t.intro}</p>
            <label className="field"><span>{t.modName} *</span>
              <input ref={first} name="mod_name" required maxLength={120} />
            </label>
            <label className="field"><span>{t.link}</span>
              <input name="link" type="url" maxLength={300} placeholder="https://" />
            </label>
            <label className="field"><span>{t.version}</span>
              <select name="game_version" defaultValue="GOG">
                <option value="GOG">GOG</option>
                <option value="Steam">Steam</option>
                <option value="Both">{t.both}</option>
              </select>
            </label>
            <label className="field"><span>{t.details} *</span>
              <textarea name="details" required rows={4} maxLength={2000} />
            </label>
            <label className="field"><span>{t.email}</span>
              <input name="email" type="email" maxLength={200} />
            </label>
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {state === "failed" && (
              <p role="alert" className="mt-4 text-sm text-khaki">
                {t.failed} <a className="underline" href={`mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent("Mod request")}`}>{REQUEST_EMAIL}</a>
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={state === "sending"} className="request-button disabled:opacity-60">
                {state === "sending" ? t.sending : t.send}
              </button>
              <button type="button" onClick={onClose} className="dl-button dl-secondary">{t.cancel}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
