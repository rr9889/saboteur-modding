import type { Category } from "@/data/mods";

export type Locale = "en" | "ru";

const REPO_ISSUES = "https://github.com/rr9889/saboteur-modding/issues/new";

export const ui = {
  en: {
    subtitle: "Mods, tools and research for The Saboteur on PC.",
    categories: "Categories",
    allMods: "All mods",
    search: "Search mods",
    noMods: "No mods found.",
    noPreview: "No preview yet",
    request: "Request a Mod",
    language: "Language",
    modCount: (n: number) => `${n} ${n === 1 ? "mod" : "mods"}`,
    requestTitle: "Mod request: ",
    requestBody:
      "Mod name:\n\nLink (Nexus, ModDB, GitHub...):\n\nGame version (GOG / Steam):\n\nWhat it does:\n",
  },
  ru: {
    subtitle: "Моды, инструменты и исследования для The Saboteur на ПК.",
    categories: "Категории",
    allMods: "Все моды",
    search: "Поиск модов",
    noMods: "Моды не найдены.",
    noPreview: "Пока нет превью",
    request: "Предложить мод",
    language: "Язык",
    modCount: (n: number) => `${n} ${ruPlural(n, "мод", "мода", "модов")}`,
    requestTitle: "Запрос мода: ",
    requestBody:
      "Название мода:\n\nСсылка (Nexus, ModDB, GitHub...):\n\nВерсия игры (GOG / Steam):\n\nЧто делает мод:\n",
  },
} as const;

function ruPlural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export function requestUrl(locale: Locale) {
  const t = ui[locale];
  return `${REPO_ISSUES}?title=${encodeURIComponent(t.requestTitle)}&body=${encodeURIComponent(t.requestBody)}`;
}

const categoryRu: Record<Category, string> = {
  "Gameplay & Overhauls": "Геймплей и оверхолы",
  "Cheats & Saves": "Читы и сохранения",
  "Weapons & Combat": "Оружие и бой",
  "Characters & Clothing": "Персонажи и одежда",
  "World & Environment": "Мир и окружение",
  Vehicles: "Транспорт",
  "Visuals & Graphics": "Визуал и графика",
  Audio: "Звук",
  Interface: "Интерфейс",
  "Fixes & Performance": "Исправления и производительность",
  "Tools & Resources": "Инструменты и ресурсы",
};

export function categoryName(name: Category, locale: Locale) {
  return locale === "ru" ? categoryRu[name] : name;
}

/** Reasons shown on a disabled download button. */
const missingRu: Record<string, string> = {
  "Coming soon": "Скоро",
  "Not released yet": "Ещё не выпущен",
  "Not tested on Steam": "Не проверен в Steam",
  "GOG only for now": "Пока только GOG",
  "Steam only": "Только Steam",
  "GOG exe only": "Только для exe GOG",
};

export function missingText(text: string, locale: Locale) {
  return locale === "ru" ? (missingRu[text] ?? text) : text;
}

/** Russian text for each listing, by id. Mod names stay as they are. */
export const listingRu: Record<string, { summary: string; imageAlt?: string }> = {
  "weapon-wheel": {
    summary: "Удерживайте Q, чтобы открыть радиальное колесо оружия с иконками из самой игры: до 16 стволов, а с Saboteur Script Extender ещё и кинжал.",
    imageAlt: "Колесо оружия в игре, выбран помповый дробовик",
  },
  skipintro: {
    summary: "Быстрый запуск: анимированный логотип, пока не будет готово живое 3D-главное меню, около 6 секунд вместо 24.",
    imageAlt: "Логотип The Saboteur во время запуска игры",
  },
  "steam-modding-base": { summary: "Базовые файлы для моддинга Steam-версии игры (zip 136 МБ на Google Диске)." },
  "keep-disguise": { summary: "Когда враги раскрывают вашу маскировку, Шон остаётся в форме. Тревога всё равно поднимается." },
  "knowledge-base": { summary: "Имена функций, адреса и заметки исследований для моддеров, а также MCP-сервер для ИИ-ассистентов." },
  "level-editor": { summary: "Редактор уровней и инструменты для ресурсов. Выпуск в исходниках." },
  sabse: { summary: "Расширитель скриптов с поддержкой Lua-модов и нативных плагинов." },
  outfit: {
    summary: "Заменяет маскировку Шона настоящей солдатской формой: китель, воротник, галстук и снаряжение.",
    imageAlt: "Шон в солдатской форме из мода",
  },
  bodydrag: {
    summary: "Оттаскивайте тела с глаз долой.",
    imageAlt: "Шон оттаскивает тела в игре",
  },
  tourism: {
    summary: "Телепортация между достопримечательностями Парижа. Требуется Saboteur Script Extender.",
  },
  scout: { summary: "Запланированный инструмент телеметрии для редактора уровней." },
};
