"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, CheckCircle2, Info, Monitor } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { detectMac, macLabel, type MacCheck } from "@/lib/macVersion";

export const HOLD_EVENT = "mdc:download-held";

// Under the download button: tells the visitor whether MacDiskCleaner runs
// on the Mac they're browsing from. Rendered after hydration only, so the
// server HTML (and what search engines see) is the neutral requirement line.
export function MacCompatNote({ check: given }: { check?: MacCheck | null }) {
  const t = useTranslations("macCheck");
  const [own, setOwn] = useState<MacCheck | null>(null);
  const [held, setHeld] = useState(false);
  const check = given ?? own;

  useEffect(() => {
    const hide = () => setHeld(true);
    window.addEventListener(HOLD_EVENT, hide);
    return () => window.removeEventListener(HOLD_EVENT, hide);
  }, []);

  useEffect(() => {
    if (given !== undefined) return;
    let alive = true;
    detectMac().then((c) => alive && setOwn(c));
    return () => {
      alive = false;
    };
  }, [given]);

  if (held) return null;
  if (!check || check.kind === "mac-unknown") {
    return (
      <p className="text-[13px] text-[#6E6E73] mt-4 flex items-start justify-center gap-2">
        <Info size={15} className="flex-shrink-0 mt-0.5 text-[#007AFF]" />
        <span>{t("unknown")}</span>
      </p>
    );
  }
  if (check.kind === "other") {
    return (
      <div className="mt-5 rounded-2xl bg-[#F5F5F7] p-4 text-start flex items-start gap-3 max-w-[560px] mx-auto">
        <Monitor size={18} className="flex-shrink-0 mt-0.5 text-[#007AFF]" />
        <div>
          <p className="text-[14px] font-semibold text-[#1D1D1F]">{t("otherTitle")}</p>
          <p className="text-[13px] text-[#6E6E73]">{t("otherText")}</p>
        </div>
      </div>
    );
  }
  const mac = macLabel(check.version);
  if (check.supported) {
    return (
      <p className="text-[13px] text-[#1D7A35] font-medium mt-4 flex items-start justify-center gap-2">
        <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5 text-[#34C759]" />
        <span>{t("supported", { mac })}</span>
      </p>
    );
  }
  return <TooOldNote mac={mac} />;
}

export function TooOldNote({ mac, children }: { mac: string; children?: React.ReactNode }) {
  const t = useTranslations("macCheck");
  return (
    <div className="mt-5 rounded-2xl border border-[#FF9500]/40 bg-[#FFF8EC] p-5 text-start max-w-[560px] mx-auto">
      <p className="flex items-center gap-2 text-[15px] font-bold text-[#1D1D1F] mb-1">
        <AlertTriangle size={17} className="text-[#C2410C] flex-shrink-0" /> {t("tooOldTitle", { mac })}
      </p>
      <p className="text-[13px] text-[#6E6E73] mb-3">{t("tooOldText")}</p>
      <ul className="text-[14px] space-y-1 mb-1">
        <li>
          <Link href="/blog/which-macos-can-my-mac-run" className="text-[#007AFF] font-semibold">{t("guide1")}</Link>
        </li>
        <li>
          <Link href="/blog/old-mac-big-sur-catalina-cleanup" className="text-[#007AFF] font-semibold">{t("guide2")}</Link>
        </li>
      </ul>
      {children}
    </div>
  );
}
