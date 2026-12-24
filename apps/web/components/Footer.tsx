"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AppleLogo } from "@/components/AppleLogo"

export function Footer() {
  const tNav = useTranslations("nav");
  const t = useTranslations("footer");
  const ta = useTranslations("a11y");
  const tLinks = useTranslations("footerLinks");

  return (
    <footer className="bg-[#F5F5F7] border-t border-[rgba(0,0,0,0.06)] py-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-[15px] text-[#1D1D1F]">
            <AppleLogo size={17} /> MacDiskCleaner
          </Link>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#6E6E73] font-medium">
            <Link href={{ pathname: "/", hash: "features" }} className="hover:text-[#1D1D1F] transition-colors">{tNav("features")}</Link>
            <Link href="/pricing" className="hover:text-[#1D1D1F] transition-colors">{tNav("pricing")}</Link>
            <Link href="/downloads" className="hover:text-[#1D1D1F] transition-colors">{tLinks("download")}</Link>
            <Link href="/mac-cleaner" className="hover:text-[#1D1D1F] transition-colors">{tLinks("macCleaner")}</Link>
            <Link href="/free-mac-cleaner" className="hover:text-[#1D1D1F] transition-colors">{tNav("freeMacCleaner")}</Link>
            <Link href="/disk-space-analyzer-mac" className="hover:text-[#1D1D1F] transition-colors">{tLinks("diskAnalyzer")}</Link>
            <Link href="/mac-optimizer" className="hover:text-[#1D1D1F] transition-colors">{tLinks("macOptimizer")}</Link>
            <Link href="/mac-storage-cleaner" className="hover:text-[#1D1D1F] transition-colors">{tLinks("macStorageCleaner")}</Link>
            <Link href="/mac-memory-cleaner" className="hover:text-[#1D1D1F] transition-colors">{tLinks("macMemoryCleaner")}</Link>
            <Link href="/mac-system-monitor" className="hover:text-[#1D1D1F] transition-colors">{tLinks("systemMonitor")}</Link>
            <Link href="/mac-file-search" className="hover:text-[#1D1D1F] transition-colors">{tLinks("fileSearch")}</Link>
            <Link href="/mac-uninstaller" className="hover:text-[#1D1D1F] transition-colors">{tLinks("uninstaller")}</Link>
            <Link href="/duplicate-file-finder-mac" className="hover:text-[#1D1D1F] transition-colors">{tLinks("duplicates")}</Link>
            <Link href="/large-file-finder-mac" className="hover:text-[#1D1D1F] transition-colors">{tLinks("largeFiles")}</Link>
            <Link href="/mac-cleaner-no-subscription" className="hover:text-[#1D1D1F] transition-colors">{tLinks("noSubscription")}</Link>
            <Link href="/blog" className="hover:text-[#1D1D1F] transition-colors">{tLinks("guides")}</Link>
            <Link href="/developers" className="hover:text-[#1D1D1F] transition-colors">{tLinks("developers")}</Link>
            <Link href="/clear-system-data-mac" className="hover:text-[#1D1D1F] transition-colors">{tLinks("systemData")}</Link>
            <Link href="/vs/cleanmymac" className="hover:text-[#1D1D1F] transition-colors">{tLinks("vsCleanMyMac")}</Link>
            <Link href="/vs/onyx" className="hover:text-[#1D1D1F] transition-colors">vs. OnyX</Link>
            <Link href="/vs/daisydisk" className="hover:text-[#1D1D1F] transition-colors">vs. DaisyDisk</Link>
            <Link href="/security" className="hover:text-[#1D1D1F] transition-colors">{tLinks("safety")}</Link>
            <Link href="/changelog" className="hover:text-[#1D1D1F] transition-colors">{tLinks("changelog")}</Link>
            <Link href="/help" className="hover:text-[#1D1D1F] transition-colors">{tLinks("help")}</Link>
            <Link href="/contact" className="hover:text-[#1D1D1F] transition-colors">{tLinks("contact")}</Link>
            <Link href="/privacy" className="hover:text-[#1D1D1F] transition-colors">{t("privacy")}</Link>
            <Link href="/terms" className="hover:text-[#1D1D1F] transition-colors">{t("terms")}</Link>
          </nav>
        </div>
        <hr className="divider mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-[12px] text-[#6E6E73]">
          <p>{t("copyright")}</p>
          <p>
            {t.rich("tagline", {
              heart: () => (
                <svg aria-label={ta("love")} role="img" viewBox="0 0 24 24" width="13" height="13" className="inline-block align-[-2px] mx-[3px] fill-[#FF3B30]">
                  <path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.1 4.5 6 4.5c2.2 0 3.6 1.2 4.5 2.6l1.5 2 1.5-2c.9-1.4 2.3-2.6 4.5-2.6 3.9 0 5.6 4.1 4 7.2C19.5 16.4 12 21 12 21z" />
                </svg>
              ),
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
