import type { Metadata } from "next";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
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
  title: "Cookie Policy | DarkShepherd",
  description:
    "How DarkShepherd uses cookies and similar technologies, and how you can manage them.",
};

export default function CookiePolicyPage() {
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
                Cookie Policy
              </span>
              <p className="text-sm text-white/55">
                Effective Date: December 23, 2026
              </p>
            </header>

            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              DarkShepherd uses cookies and similar technologies to operate this
              marketing website and, with your consent, to identify visiting
              companies through Apollo.io.
            </p>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                What Are Cookies
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Cookies are small text files stored on your device when you visit
                a website.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Types of Cookies We Use
              </h2>

              <div className="flex flex-col gap-2">
                <h3
                  className="text-base font-semibold"
                  style={marketingEyebrowStyle}
                >
                  Essential Cookies
                </h3>
                <p className="text-base leading-relaxed text-white/75">
                  Required for website functionality and security.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3
                  className="text-base font-semibold"
                  style={marketingEyebrowStyle}
                >
                  Visitor Identification
                </h3>
                <p className="text-base leading-relaxed text-white/75">
                  With your consent, DarkShepherd loads the Apollo.io website
                  tracker on this marketing website. Apollo.io may use cookies
                  and similar technologies to collect technical and browsing
                  information, such as IP address, device and browser details,
                  pages viewed, and referring pages, and may associate a visit
                  with a company or professional profile.
                </p>
                <p className="text-base leading-relaxed text-white/75">
                  Apollo visitor identification is used to understand which
                  organizations visit DarkShepherd and to support sales and
                  marketing outreach. The Apollo tracker loads only after you
                  accept this tracking. It does not load if consent is declined
                  or has not been given.
                </p>
              </div>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Managing Cookies
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                You can accept, reject, or change Apollo visitor identification
                at any time using{" "}
                <CookiePreferencesButton className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text font-medium text-transparent underline-offset-2 hover:underline" />
                . Withdrawing consent stops further Apollo tracking. You may also
                control cookies through your browser settings. Disabling certain
                cookies may affect website functionality.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Updates
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                We may update this Cookie Policy periodically. Any updates will be
                reflected on this page.
              </p>
            </section>
          </article>
        </InternalPageShell>
      </SiteMain>

      <SiteFooter />
    </div>
  );
}
