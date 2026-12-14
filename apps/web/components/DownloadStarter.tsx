"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Terminal } from "lucide-react";
import { detectMac, macLabel } from "@/lib/macVersion";
import { HOLD_EVENT, TooOldNote } from "@/components/MacCompatNote";

// Every "Download" button on the site lands on /downloads?start=1 (in the
// visitor's language). This starts the .dmg download immediately (the file
// is served with Content-Disposition: attachment, so the page stays put) and
// shows exactly how to open it — without that guidance, macOS's first-launch
// dialog ("Apple could not verify…") looks like the app is broken.
export function DownloadStarter() {
  const t = useTranslations("downloadStarter");
  const tc = useTranslations("macCheck");
  const [started, setStarted] = useState(false);
  // Set when the visitor's Mac is known to be too old (or isn't a Mac):
  // the download is held back and they see why, with a way to get it anyway.
  const [blocked, setBlocked] = useState<{ mac: string | null } | null>(null);
  const fired = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("start") !== "1" || fired.current) return;
    // A ref, not effect cleanup, guards against a second run: React may run
    // effects twice (Strict Mode), and cancelling the timer in cleanup would
    // drop the download entirely because ?start=1 is already gone by then.
    fired.current = true;
    // Started before the URL is cleaned: it reads the query synchronously.
    const pending = detectMac();
    // Drop ?start=1 so a refresh doesn't download a second copy.
    window.history.replaceState(null, "", window.location.pathname);
    pending.then((check) => {
      if ((check.kind === "mac" && !check.supported) || check.kind === "other") {
        setBlocked({ mac: check.kind === "mac" ? macLabel(check.version) : null });
        // The note under the page's download button would repeat this box.
        window.dispatchEvent(new Event(HOLD_EVENT));
        return;
      }
      setStarted(true);
      setTimeout(() => {
        window.location.href = "/api/download?src=dmg";
      }, 400);
    });
  }, []);

  if (blocked) {
    return (
      <section className="pt-28 px-6">
        <div className="max-w-[760px] mx-auto">
          {blocked.mac ? (
            <TooOldNote mac={blocked.mac}>
              <a href="/api/download?src=dmg-old-mac" className="inline-block text-[13px] text-[#6E6E73] underline mt-2">
                {tc("downloadAnyway")}
              </a>
            </TooOldNote>
          ) : (
            <div className="rounded-2xl bg-[#F5F5F7] p-5 text-left max-w-[560px] mx-auto">
              <p className="text-[15px] font-bold text-[#1D1D1F] mb-1">{tc("otherTitle")}</p>
              <p className="text-[13px] text-[#6E6E73] mb-2">{tc("otherText")}</p>
              <a href="/api/download?src=dmg-not-mac" className="inline-block text-[13px] text-[#6E6E73] underline">
                {tc("downloadAnyway")}
              </a>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (!started) return null;

  const rich = {
    b: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
    i: (chunks: React.ReactNode) => <em>{chunks}</em>,
    warn: (chunks: React.ReactNode) => <span className="text-[#C2410C] font-semibold">{chunks}</span>,
  };

  return (
    <section className="pt-28 px-6">
      <div className="max-w-[760px] mx-auto rounded-3xl border-2 border-[#34C759]/30 bg-[#F2FBF4] p-7 sm:p-9">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 size={22} className="text-[#34C759] flex-shrink-0" />
          <h2 className="text-[22px] font-bold text-[#1D1D1F]">{t("started")}</h2>
        </div>
        <p className="text-[14px] text-[#6E6E73] mb-6">
          {t.rich("notStarted", {
            link: (chunks) => (
              <a href="/api/download?src=dmg" className="text-[#007AFF] font-semibold">
                {chunks}
              </a>
            ),
          })}
        </p>

        <p className="text-[15px] font-bold text-[#1D1D1F] mb-3">{t("firstTime")}</p>
        <ol className="space-y-3 text-[14px] text-[#1D1D1F] list-decimal pl-5 mb-6">
          <li>{t.rich("step1", rich)}</li>
          <li>{t.rich("step2", rich)}</li>
          <li>{t("step3")}</li>
        </ol>

        <div className="rounded-2xl bg-white border border-[rgba(0,0,0,0.06)] p-5">
          <p className="flex items-center gap-2 text-[14px] font-bold text-[#1D1D1F] mb-2">
            <Terminal size={15} /> {t("zeroTitle")}
          </p>
          <p className="text-[13px] text-[#6E6E73] mb-3">{t("zeroText")}</p>
          <code className="block bg-[#F5F5F7] rounded-xl px-4 py-3 text-[13px] text-[#1D1D1F] break-all select-all">
            curl -fsSL https://www.macdiskcleaner.com/install.sh | bash
          </code>
        </div>
      </div>
    </section>
  );
}
