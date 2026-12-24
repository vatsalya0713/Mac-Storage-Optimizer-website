"use client";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES } from "@/i18n/locales";
import { Globe } from "lucide-react";


export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("a11y");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className={`relative flex items-center ${className}`}>
      <Globe size={14} className="absolute start-2.5 pointer-events-none text-[#6E6E73]" />
      <select
        aria-label={t("changeLanguage")}
        value={locale}
        onChange={(e) => router.replace(pathname, { locale: e.target.value })}
        className="appearance-none bg-transparent ps-7 pe-2 py-1.5 text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer rounded-full border border-transparent hover:border-[rgba(0,0,0,0.08)] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/30"
      >
        {LOCALES.map(({ code, label, tag }) => (
          <option key={code} value={code} lang={tag}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
