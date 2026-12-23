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
  title: "Privacy & Data Protection Policy | DarkShepherd",
  description:
    "How DarkShepherd, a product of CodeCraftBrew LLC, processes Shopify and operational data for its order-operations Beta.",
};

const inlineLinkClass =
  "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text font-medium text-transparent underline-offset-2 hover:underline";

function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 pl-1 text-base leading-relaxed text-white/75">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-400"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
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
                Privacy & Data Protection Policy
              </span>
              <p className="text-sm text-white/55">
                Effective Date: December 23, 2026
              </p>
            </header>

            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              DarkShepherd is a product of CodeCraftBrew LLC. This policy
              describes how DarkShepherd processes Shopify and operational data
              to provide its order-operations functionality.
            </p>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Information Processed
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd processes only Shopify data reasonably necessary to
                provide its order-operations functionality. Current Beta
                functionality may process:
              </p>
              <PolicyList
                items={[
                  "Order identifiers and order status",
                  "Payment status",
                  "Fulfillment status and fulfillment events",
                  "Tracking status and tracking information",
                  "Refund and cancellation status",
                  "Order timestamps and operational event history",
                  "Shopify shop and application session information",
                  "Investigation notes, investigation status, ownership, and operational records created in DarkShepherd",
                ]}
              />
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd currently does not require customer name, email
                address, phone number, or street address for Beta V1
                functionality.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                How Information Is Used
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd uses this information to:
              </p>
              <PolicyList
                items={[
                  "Identify orders requiring merchant attention",
                  "Detect order-status mismatches and stalled activity",
                  "Provide investigation context and operational history",
                  "Recommend next actions to merchant teams",
                  "Maintain investigation workflow and history",
                  "Operate, secure, troubleshoot, and improve DarkShepherd",
                ]}
              />
              <p className="text-base leading-relaxed text-white/75">
                Protected customer data is not used for advertising, customer
                profiling, or sale of personal information.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Purpose Limitation and Data Minimization
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd limits processing to what is reasonably necessary
                for the order-operations functionality a merchant uses. Access
                to Shopify data is limited to the permissions required for that
                functionality. Beta V1 does not request customer name, email
                address, phone number, or street address.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Service Providers
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd uses service providers to host the application,
                store operational records, and connect to Shopify. Those
                providers process information only as needed to provide the
                service. If you consent to Apollo.io visitor identification on
                this marketing website, Apollo.io processes website visit
                information as described below. DarkShepherd does not sell
                personal information to service providers or other third
                parties.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Security
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd uses encrypted connections for data in transit and
                managed infrastructure designed to provide encryption at rest
                and access controls.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Data Retention
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd retains merchant and operational data only for as
                long as needed to provide the service, as described in the{" "}
                <SmoothLink href="/data-retention" className={inlineLinkClass}>
                  Data Retention Policy
                </SmoothLink>
                . Protected customer data is not retained indefinitely or for
                speculative future use.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Merchant Responsibilities
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Merchants remain responsible for their Shopify store, their
                customers, and the notices they provide about how store data is
                used. Merchants should grant DarkShepherd only the Shopify
                access required for the functionality they use. Investigation
                notes and workflow records created in DarkShepherd are the
                merchant&apos;s operational records.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Data Requests and Deletion
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Merchants may request access to, correction of, or deletion of
                data DarkShepherd holds for their shop by contacting us at the
                address below. After app uninstall or account termination,
                DarkShepherd deletes or de-identifies merchant and protected
                customer data under its control within 30 days, except where a
                longer period is described in the{" "}
                <SmoothLink href="/data-retention" className={inlineLinkClass}>
                  Data Retention Policy
                </SmoothLink>
                .
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Marketing Website
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Visitors to this marketing website may submit a name, email
                address, company, website, or scheduling details through contact
                and beta forms. That information is used to respond to inquiries
                and operate the website.
              </p>
              <p className="text-base leading-relaxed text-white/75">
                With your consent, DarkShepherd uses Apollo.io to identify
                companies that visit this marketing website. Apollo.io may
                collect technical and browsing information such as IP address,
                device and browser details, pages viewed, and referring pages,
                and may associate a visit with a company or professional
                profile. This tracking is used to understand which organizations
                visit DarkShepherd and to support sales and marketing outreach.
                Apollo.io loads only after you accept this tracking. It does not
                load if consent is declined or has not been given. You can
                change or withdraw consent at any time through Cookie
                Preferences. Cookie practices are described in the{" "}
                <SmoothLink href="/cookie-policy" className={inlineLinkClass}>
                  Cookie Policy
                </SmoothLink>
                .
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Changes to This Policy
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                We may update this policy from time to time. Updates will be
                posted on this page with a revised effective date.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-white/90 sm:text-xl">
                Contact
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                DarkShepherd / CodeCraftBrew LLC
              </p>
              <p className="text-base leading-relaxed text-white/75">
                <a href="mailto:jin@darkshepherd.co" className={inlineLinkClass}>
                  jin@darkshepherd.co
                </a>
              </p>
            </section>
          </article>
        </InternalPageShell>
      </SiteMain>

      <SiteFooter />
    </div>
  );
}
