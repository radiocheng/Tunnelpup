import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { en, type Strings } from "./en";
import { ptBR } from "./pt-BR";
import { zhCN } from "./zh-CN";
import type { DeepPartial } from "./types";

export type Lang = "en" | "pt-BR" | "zh-CN";
/** What the user picked in Settings; `system` follows the OS language. */
export type LocaleChoice = "system" | Lang;

export const LANGS: Lang[] = ["en", "pt-BR", "zh-CN"];

// Each language is named in itself, so the menu reads the same whatever the UI is set to.
export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: "English",
  "pt-BR": "Português (Brasil)",
  "zh-CN": "简体中文",
};

const partials: Record<Lang, DeepPartial<Strings>> = {
  en,
  "pt-BR": ptBR,
  "zh-CN": zhCN,
};

/** Deep merge so a partial locale only has to translate the parts it knows. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null || typeof over !== "object")
    return over === undefined || over === null ? base : (over as T);
  if (typeof base !== "object" || base === null || Array.isArray(base)) return base;
  const out = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(over as Record<string, unknown>)) {
    out[key] = key in out ? merge(out[key], value) : value;
  }
  return out as T;
}

const cache = new Map<Lang, Strings>();

export function stringsFor(lang: Lang): Strings {
  const cached = cache.get(lang);
  if (cached) return cached;
  const table = lang === "en" ? en : merge(en, partials[lang]);
  cache.set(lang, table);
  return table;
}

/** Tag → UI language. Matches the OS tag, not the exact region. */
export function detectLang(tag?: string): Lang {
  const value = (tag ?? navigator.language ?? "en").toLowerCase();
  if (value.startsWith("zh")) return "zh-CN";
  if (value.startsWith("pt")) return "pt-BR";
  return "en";
}

const STORAGE_KEY = "tunnelpup.locale";

export function loadChoice(): LocaleChoice {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "pt-BR" || saved === "zh-CN") return saved;
  } catch {
    /* first run, or storage blocked */
  }
  return "system";
}

export function saveChoice(choice: LocaleChoice) {
  try {
    if (choice === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* storage blocked: the choice still applies until the window closes */
  }
}

type LocaleValue = {
  choice: LocaleChoice;
  lang: Lang;
  strings: Strings;
  setChoice: (choice: LocaleChoice) => void;
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [choice, setChoiceState] = useState<LocaleChoice>(loadChoice);
  // Resolved once at start-up, then again if the OS language changes.
  const [system, setSystem] = useState<Lang>(() => detectLang());

  useEffect(() => {
    const onChange = () => setSystem(detectLang());
    window.addEventListener("languagechange", onChange);
    return () => window.removeEventListener("languagechange", onChange);
  }, []);

  const lang = choice === "system" ? system : choice;
  const strings = useMemo(() => stringsFor(lang), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LocaleValue>(
    () => ({
      choice,
      lang,
      strings,
      setChoice: (next) => {
        saveChoice(next);
        setChoiceState(next);
      },
    }),
    [choice, lang, strings],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale() outside <LocaleProvider>");
  return value;
}

/** The strings for the language currently on screen. */
export function useStrings(): Strings {
  return useLocale().strings;
}
