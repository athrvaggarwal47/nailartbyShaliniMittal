import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="px-3 pb-8 pt-16 md:px-6">
      <div className="glass-panel mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-[32px] border px-6 py-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="script-font text-gradient text-4xl leading-none">Lustre Press</p>
          <p className="max-w-xl text-sm text-[var(--muted)]">{siteConfig.description}</p>
        </div>
        <div className="space-y-2 text-sm text-[var(--muted)]">
          <p>{siteConfig.email}</p>
          <p>{siteConfig.phone}</p>
          <Link href="/admin/login" className="inline-block text-foreground transition hover:opacity-80">
            Admin login
          </Link>
        </div>
      </div>
    </footer>
  );
}
