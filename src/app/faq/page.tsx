import type { ReactNode } from "react";
import { ScrollToNextPage } from "@/components/ScrollToNextPage";
import { InternalPageShell } from "@/components/layout/InternalPageShell";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteMain } from "@/components/layout/SiteMain";
import { marketingEyebrowStyle } from "@/lib/marketing-styles";

type FAQItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FAQItem[] = [
  {
    question: "What is DarkShepherd?",
    answer:
      "DarkShepherd helps Shopify merchants spot orders that may need attention before they turn into customer complaints, refunds, or operational disruptions.",
  },
  {
    question: "What kinds of orders does DarkShepherd flag?",
    answer:
      "Examples include orders that are paid but not fulfilled, fulfilled without tracking, refunded while fulfillment is still active, or orders that have been sitting at the same stage longer than expected.",
  },
  {
    question: "Does DarkShepherd change anything in my Shopify store?",
    answer:
      "Not by default. DarkShepherd is designed to start read-only, so it can identify and surface issues without automatically changing your orders.",
  },
  {
    question: "How is this different from just checking Shopify?",
    answer:
      "Shopify shows you the status of an order. DarkShepherd focuses on orders where the status doesn't match what should be happening next — then helps your team see what may need attention and what to check next.",
  },
  {
    question: "Does DarkShepherd replace Shopify?",
    answer:
      "No. DarkShepherd works alongside Shopify and gives your team another layer of operational visibility.",
  },
  {
    question: "Do I need to keep all of my current apps?",
    answer:
      "Not necessarily. DarkShepherd is being built to replace several separate operational tools with one dashboard, so your team can monitor orders, exceptions, fulfillment, tracking, inventory issues, and next steps in one place.\n\nYou can still keep the systems that are essential to your operation, but the goal is to reduce unnecessary app overlap and dashboard hopping.",
  },
  {
    question: "How quickly does DarkShepherd detect an issue?",
    answer:
      "DarkShepherd monitors order activity and looks for exceptions based on status, timing, and expected order progression. Exact timing can vary depending on the type of issue.",
  },
  {
    question: "Can my team see why an order was flagged?",
    answer:
      "Yes. The goal is to show what happened, what appears unusual, and what your team may want to check next — without making you hunt through multiple screens.",
  },
  {
    question: "Is DarkShepherd only for large Shopify stores?",
    answer:
      "No. DarkShepherd is designed for Shopify merchants of different sizes. It can be especially valuable as order volume grows and it becomes harder for a team to manually catch every order that needs attention.",
  },
  {
    question: "Can DarkShepherd see my customers' information?",
    answer:
      "DarkShepherd only accesses the Shopify data needed to identify order exceptions and provide operational visibility. Access is limited to what is required for the service.",
  },
  {
    question: "Is DarkShepherd available now?",
    answer: "DarkShepherd is currently being prepared for beta access",
  },
  {
    question: "When will the DarkShepherd beta be available?",
    answer:
      "DarkShepherd is currently being prepared for beta testing. We'll share more information about beta access as we get closer to launch.",
  },
  {
    question: "Will beta users have to pay?",
    answer:
      "Beta terms will be explained before access is activated, so you'll know exactly what is included before committing.",
  },
  {
    question: "How can I contact DarkShepherd?",
    answer: (
      <>
        You can reach us at{" "}
        <a
          href="mailto:jin@darkshepherd.co"
          className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text font-semibold text-transparent no-underline transition-colors hover:brightness-110"
        >
          jin@darkshepherd.co
        </a>{" "}
        or schedule a review directly through the site.
      </>
    ),
  },
];

export default function FAQPage() {
  return (
    <div className="relative bg-[#050816] font-display text-slate-100">
      <SiteBackground />
      <SiteHeader />
      <SiteMain internal>
        <InternalPageShell variant="medium">
          <div className="flex w-full flex-col gap-8 sm:gap-10 md:gap-12 lg:gap-14">
            <div className="mx-auto max-w-2xl text-center">
              <p>
                <span
                  className="inline-block text-xl font-semibold tracking-[0.18em] text-balance uppercase sm:text-2xl md:text-3xl md:tracking-[0.24em]"
                  style={marketingEyebrowStyle}
                >
                  Frequently Asked Questions
                </span>
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:gap-4">
              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-4 text-left backdrop-blur-sm sm:px-6 sm:py-5 md:px-7"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-base font-semibold sm:text-[17px] [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 bg-clip-text text-transparent">
                      {item.question}
                    </span>
                    <span
                      className="mt-0.5 shrink-0 text-amber-300 transition group-open:rotate-180"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <div className="whitespace-pre-line mt-3.5 text-sm leading-relaxed text-white/75 sm:text-base sm:leading-[1.7]">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </InternalPageShell>
        <ScrollToNextPage prevHref="/pricing" />
      </SiteMain>

      <SiteFooter />
    </div>
  );
}
