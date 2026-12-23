import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";

// The site is static (GitHub Pages), so a relay service delivers requests by email, in the background:
// the visitor never leaves the page and no email app opens.
// WEB3FORMS_KEY: free access key from https://web3forms.com for reeserayven98@gmail.com (public by design).
// FORMSUBMIT_ALIAS: second relay, tried when Web3Forms is not set up or does not answer.
const WEB3FORMS_KEY = "cc86b1d7-caef-4475-93b4-998c76a07c6a";
const FORMSUBMIT_ALIAS = "a819b082882b2fbcad4441b189991e6c";

const text = {
  en: {
    title: "Request a Mod",
    intro: "Tell us which mod you would like to see listed. Your request is sent by email.",
    modName: "Mod name",
    version: "Game version",
    both: "Both",
    details: "What it does / why it should be added",
    email: "Your email (optional, for a reply)",
    send: "Send request",
    sending: "Sending... (can take up to a minute)",
    cancel: "Cancel",
    close: "Close",
    thanks: "Thank you! Your request was sent.",
    failed: "The request could not be sent right now. Please try again in a minute.",
  },
  ru: {
    title: "Предложить мод",
    intro: "Расскажите, какой мод вы хотите видеть в списке. Запрос будет отправлен по электронной почте.",
    modName: "Название мода",
    version: "Версия игры",
    both: "Обе",
    details: "Что делает мод и почему его стоит добавить",
    email: "Ваш email (необязательно, для ответа)",
    send: "Отправить запрос",
    sending: "Отправка... (может занять до минуты)",
    cancel: "Отмена",
    close: "Закрыть",
    thanks: "Спасибо! Ваш запрос отправлен.",
    failed: "Сейчас не удалось отправить запрос. Попробуйте ещё раз через минуту.",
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

  async function viaWeb3Forms(fields: Record<string, unknown>) {
    if (!WEB3FORMS_KEY) return false;
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: "Saboteur Modding", ...fields }),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    return res.ok && json.success === true;
  }

  async function viaFormSubmit(fields: Record<string, unknown>) {
    // FormSubmit can take 30+ seconds to answer even when the email goes through.
    const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_ALIAS}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(60000),
      body: JSON.stringify({ _template: "table", _captcha: "false", _subject: fields.subject, ...fields }),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return res.ok && String(json.success) === "true";
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (data._honey) return; // bots fill the hidden field
    setState("sending");
    const fields = {
      subject: `Saboteur Modding - mod request: ${String(data.mod_name ?? "")}`,
      mod_name: data.mod_name, game_version: data.game_version,
      details: data.details, email: data.email, language: locale,
    };
    for (const relay of [viaWeb3Forms, viaFormSubmit]) {
      try {
        if (await relay(fields)) { setState("sent"); return; }
      } catch { /* try the next relay */ }
    }
    setState("failed");
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="request-title" className="modal-panel paper-panel">
        <div className="flex items-start justify-between gap-4">
          <h2 id="request-title" className="font-display text-2xl uppercase">{t.title}</h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="paper-close grid size-11 place-items-center">
            <img src={`${import.meta.env.BASE_URL}art/close-x.webp`} alt="" aria-hidden="true" className="paper-close-x" />
          </button>
        </div>
        {state === "sent" ? (
          <div className="mt-4">
            <img src={`${import.meta.env.BASE_URL}art/stamp.webp`} alt="" aria-hidden="true" className="paper-stamp" width={205} height={139} />
            <p>{t.thanks}</p>
            <button type="button" onClick={onClose} className="request-button mt-6">{t.close}</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <p className="mt-2 text-sm paper-muted">{t.intro}</p>
            <label className="field"><span>{t.modName} *</span>
              <input ref={first} name="mod_name" required maxLength={120} />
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
                {t.failed}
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
