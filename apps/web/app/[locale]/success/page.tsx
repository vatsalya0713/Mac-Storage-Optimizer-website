"use client";
import { Suspense, useEffect, useState } from "react";
import { downloadHref } from "@/components/site/DownloadButton";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Check, Copy, Loader2, Download } from "lucide-react";
import { AppleLogo } from "@/components/AppleLogo"
import { Link } from "@/i18n/navigation";

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}

// 15 polls at 2s + 20 at 5s ≈ 2 minutes (well under the endpoint's 60/min rate limit).
const MAX_POLL_ATTEMPTS = 35

function SuccessContent() {
  const t = useTranslations("success");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("payment_id");
  const fromApp = searchParams.get("from") === "app";

  const [key, setKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (!paymentId || key) return;
    // The Dodo webhook usually lands within seconds but can lag (provider
    // retries, a cold function). Poll fast for ~30s, then slower up to ~2 min
    // before falling back to "check your email".
    if (attempts > MAX_POLL_ATTEMPTS) return;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/license/by-payment?payment_id=${encodeURIComponent(paymentId)}`);
        if (res.ok) {
          const data = await res.json();
          setKey(data.key);
        } else {
          setAttempts((n) => n + 1);
        }
      } catch {
        setAttempts((n) => n + 1);
      }
    }, attempts === 0 ? 500 : attempts < 15 ? 2000 : 5000);

    return () => clearTimeout(timer);
  }, [paymentId, key, attempts]);

  const copyKey = () => {
    if (!key) return;
    navigator.clipboard.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const timedOut = attempts > MAX_POLL_ATTEMPTS && !key;

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6 py-20">
      <div className="max-w-[480px] w-full text-center">
        <div className="w-16 h-16 rounded-full bg-[#EDFAF0] flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-[#34C759]" strokeWidth={2.5} />
        </div>
        <h1 className="text-[32px] font-extrabold tracking-tight text-[#1D1D1F] mb-2">{t("title")}</h1>
        <p className="text-[16px] text-[#6E6E73] mb-8">{t("subtitle")}</p>

        {fromApp && (
          <div className="bg-[#EDF4FF] text-[#0A4FB3] rounded-xl px-4 py-3 mb-6 text-[14px] font-medium text-start">
            {t("appNote")}
          </div>
        )}

        <div className="bento-card p-6 mb-8 text-start">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">{t("keyLabel")}</p>
          {key ? (
            <div className="flex items-center justify-between gap-3 bg-[#F5F5F7] rounded-xl px-4 py-3">
              <code className="text-[16px] font-mono font-semibold text-[#007AFF]">{key}</code>
              <button onClick={copyKey} className="text-[#6E6E73] hover:text-[#1D1D1F] transition-colors flex items-center gap-1 text-[13px] font-medium">
                {copied ? <Check size={16} className="text-[#34C759]" /> : <Copy size={16} />}
                {copied ? t("copied") : t("copy")}
              </button>
            </div>
          ) : timedOut ? (
            <p className="text-[14px] text-[#6E6E73]">{t("supportNote")}</p>
          ) : (
            <div className="flex items-center gap-2 text-[#6E6E73] text-[14px] py-2">
              <Loader2 size={16} className="animate-spin" /> …
            </div>
          )}

          <hr className="divider my-5" />

          <p className="text-[13px] font-semibold text-[#6E6E73] mb-3">{t("instructionsTitle")}</p>
          <ol className="space-y-2 text-[14px] text-[#1D1D1F]">
            <li>1. {t("step1")}</li>
            <li>2. {t("step2")}</li>
            <li>3. {t("step3")}</li>
          </ol>
        </div>

        <a href={downloadHref(locale)} className="btn-primary text-[15px] py-3 px-7 inline-flex">
          <AppleLogo size={16} /> {t("downloadCta")} <Download size={16} />
        </a>

        <p className="text-[12px] text-[#9A9A9E] mt-8">{t("supportNote")}</p>
      </div>
    </main>
  );
}
