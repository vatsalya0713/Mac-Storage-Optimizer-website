"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { detectMac, macLabel, type MacCheck } from "@/lib/macVersion";
import { HOLD_EVENT, TooOldNote } from "@/components/MacCompatNote";

// The download button on /downloads. On a Mac that is known to be too old
// (or on a phone or PC) the click doesn't fetch a DMG that can't open:
// it explains why and offers the file anyway. When the version can't be
// read (Safari, Firefox) it downloads as normal.
export function GuardedDownloadLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const t = useTranslations("macCheck");
  const [check, setCheck] = useState<MacCheck | null>(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    let alive = true;
    detectMac().then((c) => alive && setCheck(c));
    return () => {
      alive = false;
    };
  }, []);

  const blocked = check && ((check.kind === "mac" && !check.supported) || check.kind === "other");

  return (
    <>
      <a
        href={href}
        className={className}
        onClick={(e) => {
          if (!blocked) return;
          e.preventDefault();
          setHeld(true);
          // The note under the button would repeat this box.
          window.dispatchEvent(new Event(HOLD_EVENT));
        }}
      >
        {children}
      </a>
      {held && check?.kind === "mac" && (
        <TooOldNote mac={macLabel(check.version)}>
          <a href="/api/download?src=dmg-old-mac" className="inline-block text-[13px] text-[#6E6E73] underline mt-2">
            {t("downloadAnyway")}
          </a>
        </TooOldNote>
      )}
      {held && check?.kind === "other" && (
        <div className="mt-5 rounded-2xl bg-[#F5F5F7] p-5 text-start max-w-[560px] mx-auto">
          <p className="text-[15px] font-bold text-[#1D1D1F] mb-1">{t("otherTitle")}</p>
          <p className="text-[13px] text-[#6E6E73] mb-2">{t("otherText")}</p>
          <a href="/api/download?src=dmg-not-mac" className="inline-block text-[13px] text-[#6E6E73] underline">
            {t("downloadAnyway")}
          </a>
        </div>
      )}
    </>
  );
}
