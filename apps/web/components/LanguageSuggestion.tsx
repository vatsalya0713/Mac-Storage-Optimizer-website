"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

const KEY = "mdc-language-suggestion";

// Shown in the suggested language, so the visitor can read it: [text, close label].
const TEXT: Record<string, [string, string]> = {
  en: ["View this page in English", "Close"],
  es: ["Ver esta página en español", "Cerrar"],
  de: ["Diese Seite auf Deutsch ansehen", "Schließen"],
  fr: ["Voir cette page en français", "Fermer"],
  it: ["Vedi questa pagina in italiano", "Chiudi"],
  "pt-BR": ["Ver esta página em português", "Fechar"],
  nl: ["Bekijk deze pagina in het Nederlands", "Sluiten"],
  tr: ["Bu sayfayı Türkçe görüntüleyin", "Kapat"],
  ja: ["このページを日本語で見る", "閉じる"],
  ko: ["이 페이지를 한국어로 보기", "닫기"],
  "zh-Hant": ["以繁體中文檢視此頁面", "關閉"],
  "zh-Hans": ["以简体中文查看此页面", "关闭"],
  ar: ["عرض هذه الصفحة بالعربية", "إغلاق"],
  pl: ["Zobacz tę stronę po polsku", "Zamknij"],
  sv: ["Visa den här sidan på svenska", "Stäng"],
  id: ["Lihat halaman ini dalam bahasa Indonesia", "Tutup"],
  th: ["ดูหน้านี้เป็นภาษาไทย", "ปิด"],
  he: ["הצגת הדף הזה בעברית", "סגירה"],
  ro: ["Vezi această pagină în română", "Închide"],
  ru: ["Открыть эту страницу на русском", "Закрыть"],
  hr: ["Pogledajte ovu stranicu na hrvatskom", "Zatvori"],
  "sr-Latn": ["Pogledajte ovu stranicu na srpskom", "Zatvori"],
  ms: ["Lihat halaman ini dalam bahasa Melayu", "Tutup"],
  ca: ["Mostra aquesta pàgina en català", "Tanca"],
  ka: ["ამ გვერდის ნახვა ქართულად", "დახურვა"],
};

/** Browser language → the language tag used in our hreflang links. */
function siteTag(browser: string) {
  const l = browser.toLowerCase();
  const base = l.split("-")[0];
  if (base === "zh") return /hant|-tw|-hk|-mo/.test(l) ? "zh-Hant" : "zh-Hans";
  if (base === "pt") return "pt-BR";
  if (base === "sr") return "sr-Latn";
  if (base === "iw") return "he";
  if (base === "in") return "id";
  return base;
}

type Suggestion = { tag: string; href: string };

// Offers the page in the visitor's own language. It never redirects, so search
// engines and shared links keep the language of their URL. Everything happens
// in the browser: the choices are the page's own hreflang links, which list
// only real translations. Fixed position, so the page does not move.
export function LanguageSuggestion() {
  const pathname = usePathname();
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);

  useEffect(() => {
    const find = (): Suggestion | null => {
      try {
        if (localStorage.getItem(KEY)) return null;
      } catch {
        return null;
      }
      const current = document.documentElement.lang;
      for (const browser of navigator.languages ?? []) {
        const tag = siteTag(browser);
        if (tag === current) return null;
        const link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${tag}"]`);
        if (link && TEXT[tag]) return { tag, href: new URL(link.href).pathname };
      }
      return null;
    };
    // After client-side navigation the new page's <head> links arrive a moment later.
    const timer = setTimeout(() => setSuggestion(find()), 400);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!suggestion) return null;
  const [text, close] = TEXT[suggestion.tag];
  const dismiss = () => {
    try { localStorage.setItem(KEY, "dismissed"); } catch {}
    setSuggestion(null);
  };
  return (
    <div
      lang={suggestion.tag}
      dir={suggestion.tag === "ar" || suggestion.tag === "he" ? "rtl" : "ltr"}
      className="fixed top-[58px] inset-x-3 sm:inset-x-auto sm:right-6 z-40 flex items-center justify-between gap-1 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] ps-4 pe-1"
    >
      <a href={suggestion.href} hrefLang={suggestion.tag} className="py-2 text-[13px] font-semibold text-[#007AFF]">
        {text}
      </a>
      <button type="button" onClick={dismiss} aria-label={close} className="p-2 text-[#6E6E73] hover:text-[#1D1D1F]">
        <X size={15} />
      </button>
    </div>
  );
}
