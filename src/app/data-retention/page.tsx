import type { Metadata } from "next";
import { SmoothLink } from "@/components/SmoothLink";
import {
  InternalBackLinkRow,
  InternalPageShell,
} from "@/components/layout/InternalPageShell";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteMain } from "@/components/layout/SiteMain";
import { marketingEyebrowStyle } from "@/lib/marketing-styles";

export const metadata: Metadata = {
  title: "Data Retention Policy | DarkShepherd",
  description:
    "How long DarkShepherd, a product of CodeCraftBrew LLC, retains merchant, session, and operational data.",
};

const inlineLinkClass =
  "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text font-medium text-transparent underline-offset-2 hover:underline";

export default function DataRetentionPolicyPage() {
  return (
    <div className="font-display relative bg-[#050816] text-slate-100">
      <SiteBackground />
      <SiteHeader />
      <SiteMain internal>
        <InternalPageShell variant="narrow">
          <InternalBackLinkRow>
            <SmoothLink
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300/85 transition hover:bg-gradient-to-r hover:from-amber-200 hover:via-amber-400 hover:to-amber-500 hover:bg-clip-text hover:text-transparent"
            >
              <span aria-hidden className="text-base">
                ↑
              </span>
              <span>Back to Home</span>
            </SmoothLink>
          </InternalBackLinkRow>

          <article className="flex w-full flex-col gap-8 text-left">
            <header className="flex flex-col gap-3">
              <span
                className="inline-block text-xl font-semibold uppercase tracking-[0.18em] sm:text-2xl md:text-3xl md:tracking-[0.22em]"
                style={marketingEyebrowStyle}
              >
                Data Retention Policy
              </span>
              <p className="text-sm text-white/55">
                Effective Date: September 28, 2026
              </p>
            </header>

            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              DarkShepherd is a product of CodeCraftBrew LLC. This policy
              describes how long DarkShepherd retains merchant and operational
              data. It supplements the{" "}
              <SmoothLink href="/privacy" className={inlineLinkClass}>
                Privacy & Data Protection Policy
              </SmoothLink>
              .
            </p>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Active Merchant Data
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Active merchant account data is retained while needed to provide
                DarkShepherd.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Investigation Records
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Order investigation records may be retained while the merchant
                account is active so merchants can review investigation history.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Authentication and Session Data
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Shopify authentication and session data is retained only as
                needed to maintain the app connection and operate the service.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Operational Logs
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Operational logs are retained only as reasonably necessary for
                security, troubleshooting, and reliability.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Uninstall and Account Termination
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                After app uninstall or account termination, DarkShepherd will
                delete or de-identify merchant and protected customer data under
                its control within 30 days, unless retention is legally
                required, needed for a security or fraud investigation, or
                necessary for an active legal dispute.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Backups
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Managed infrastructure backups may retain data temporarily until
                the provider&apos;s normal backup lifecycle expires.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                No Indefinite Retention
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd does not retain protected customer data indefinitely
                or for speculative future use.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Contact
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Questions about this policy may be directed to DarkShepherd /
                CodeCraftBrew LLC at{" "}
                <a href="mailto:jin@darkshepherd.co" className={inlineLinkClass}>
                  jin@darkshepherd.co
                </a>
                .
              </p>
            </section>
          </article>
        </InternalPageShell>
      </SiteMain>

      <SiteFooter />
    </div>
  );
}
