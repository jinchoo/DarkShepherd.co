import type { ReactNode } from "react";
import { PawScrollButton } from "@/components/PawScrollButton";
import { ScrollToNextPage } from "@/components/ScrollToNextPage";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata = {
  title: "Why DarkShepherd™",
  description:
    "DarkShepherd helps Shopify teams spot order issues, understand what needs attention, and act on the right next step.",
};

const goldText =
  "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent";

const grayText =
  "bg-gradient-to-r from-slate-300 via-slate-400 to-slate-500 bg-clip-text text-transparent";

const toolColumns = [
  { primary: "Typical Tool", secondary: "#1" },
  { primary: "Typical Tool", secondary: "#2" },
  { primary: "Typical Tool", secondary: "#3" },
] as const;

const comparisonRows = [
  {
    icon: "search",
    label: "Find orders needing attention",
    cells: ["limited", "limited", "included", "included"],
  },
  {
    icon: "link",
    label: "Checks payment → fulfillment → tracking",
    cells: ["limited", "limited", "limited", "included"],
  },
  {
    icon: "pin",
    label: "Shows the order journey",
    cells: ["limited", "limited", "included", "included"],
  },
  {
    icon: "checklist",
    label: "Identifies what should happen next",
    cells: ["limited", "limited", "limited", "included"],
  },
  {
    icon: "people",
    label: "Assigns to a team member",
    cells: ["not-focus", "not-focus", "not-focus", "included"],
  },
  {
    icon: "bolt",
    label: "Take action in the same workflow",
    cells: ["limited", "not-focus", "not-focus", "included"],
  },
  {
    icon: "resolution",
    label: "Tracks resolution",
    cells: ["not-focus", "not-focus", "limited", "included"],
  },
  {
    icon: "chart",
    label: "Built for human attention",
    cells: ["not-focus", "not-focus", "limited", "included"],
  },
] as const;

type CellState = "included" | "limited" | "not-focus";

function StatusMark({ state }: { state: CellState }) {
  const sharedClass = "flex h-5 w-5 items-center justify-center";

  if (state === "included") {
    return (
      <span className={`${sharedClass} text-amber-300`} aria-label="Included">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={2.4}
          stroke="currentColor"
          className="h-4 w-4"
          aria-hidden
        >
          <path d="m5 12.5 4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  if (state === "limited") {
    return (
      <span className={`${sharedClass} text-slate-300/90`} aria-label="Limited">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={2.2}
          stroke="currentColor"
          className="h-4 w-4"
          aria-hidden
        >
          <path d="M7 13.5h10" strokeLinecap="round" />
          <path d="M12 7v13" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return (
    <span className={`${sharedClass} text-slate-500`} aria-label="Not the primary focus">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={2.2}
        stroke="currentColor"
        className="h-4 w-4"
        aria-hidden
      >
        <path d="M5 12.5h14" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function RowIcon({ icon }: { icon: (typeof comparisonRows)[number]["icon"] }) {
  const sharedClass = "h-5 w-5";

  const icons: Record<typeof icon, ReactNode> = {
    search: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.9}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <circle cx="11" cy="11" r="5.75" />
        <path strokeLinecap="round" d="m16 16 4.5 4.5" />
      </svg>
    ),
    link: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.9}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 13.5 8.25 15.75a3 3 0 1 1-4.24-4.24l2.25-2.25a3 3 0 0 1 4.24 0"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 10.5 15.75 8.25a3 3 0 1 1 4.24 4.24l-2.25 2.25a3 3 0 0 1-4.24 0"
        />
      </svg>
    ),
    pin: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.9}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s6-5.62 6-10.2A6 6 0 1 0 6 10.8C6 15.38 12 21 12 21Z"
        />
        <circle cx="12" cy="10.8" r="2.2" />
      </svg>
    ),
    checklist: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.8}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 6.5h12M8 12h12M8 17.5h12" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"
        />
      </svg>
    ),
    people: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.8}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM5.5 18.5c.6-2 2.5-3.5 5.5-3.5s4.9 1.5 5.5 3.5"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.5 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 18.5c.5-1.1 1.6-2 3.5-2"
        />
      </svg>
    ),
    bolt: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.8}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 2 5 12.5h5L9.5 22 19 11.5h-5L13.5 2Z"
        />
      </svg>
    ),
    resolution: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.8}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5h14M12 5.5v14" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m8 8 8 8M16 8l-8 8" />
      </svg>
    ),
    chart: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth={1.8}
        stroke="currentColor"
        className={sharedClass}
        aria-hidden
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18.5h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 15V9M12 15V6.5M17 15v-3.5" />
      </svg>
    ),
  };

  return icons[icon];
}

function ComparisonCell({ state }: { state: CellState }) {
  const baseClass =
    "flex min-h-[76px] items-center justify-center border-l border-white/10 px-4 py-3";

  if (state === "included") {
    return (
      <div className={`${baseClass} bg-white/[0.02]`}>
        <StatusMark state={state} />
      </div>
    );
  }

  return (
    <div className={baseClass}>
      {state === "limited" ? <StatusMark state={state} /> : <StatusMark state={state} />}
    </div>
  );
}

export default function WhyDarkShepherdPage() {
  return (
    <div className="relative min-h-[100dvh] bg-[#050816] font-display text-slate-100">
      <SiteBackground />
      <SiteHeader />

      <div className="relative z-10">
        <SiteContainer className="pt-12 pb-16 sm:pt-16 lg:pt-20">
          <section className="mx-auto max-w-5xl text-center">
            <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.02em] text-balance sm:text-5xl lg:text-[3.35rem] xl:text-[4.15rem]">
              <span className={grayText}>Built for the orders</span>
              <br />
              <span className={grayText}>that</span>{" "}
              <span className={goldText}>need attention</span>
            </h1>

            <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-pretty text-slate-300/90 sm:text-lg">
              Many ecommerce tools automate workflows, analyze performance, or alert teams when
              something changes.
              <span className="sm:block" />
              DarkShepherd™ focuses on the individual orders where what happened doesn’t match what
              should be happening next.
            </p>
          </section>

          <section className="mt-10 overflow-hidden rounded-[1.5rem] border border-amber-300/30 bg-[#050816]/80 shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:mt-12">
            <div className="overflow-x-auto">
              <div className="min-w-[900px] md:min-w-0">
                <div className="grid grid-cols-[180px_repeat(4,180px)] border-b border-white/10 bg-[#0b0f1a]/80 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)]">
                  <div className="sticky left-0 z-10 border-r border-white/10 bg-[#0b0f1a]/90 px-4 py-4 text-left text-sm font-medium tracking-[0.18em] text-slate-300 uppercase md:static md:bg-[#0b0f1a]/80">
                    &nbsp;
                  </div>
                  {toolColumns.map((column) => (
                    <div
                      key={column.secondary}
                      className="border-l border-white/10 px-4 py-4 text-center text-sm font-semibold tracking-[0.16em] text-slate-300/90 uppercase"
                    >
                      <span className="block">{column.primary}</span>
                      <span className="mt-1 block">{column.secondary}</span>
                    </div>
                  ))}
                  <div className="border-l border-amber-300/40 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 px-4 py-4 text-center text-xl font-semibold whitespace-nowrap text-slate-950 sm:text-2xl">
                    DarkShepherd™
                  </div>
                </div>

                {comparisonRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[180px_repeat(4,180px)] border-b border-white/10 last:border-b-0 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)]"
                  >
                    <div className="sticky left-0 z-10 flex items-center gap-4 border-r border-white/10 bg-[#050816]/90 px-4 py-4 md:static md:bg-transparent">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-400/40 bg-white/[0.02] text-amber-300">
                        <RowIcon icon={row.icon} />
                      </span>
                      <span className="min-w-0 text-left text-base font-semibold text-slate-400">
                        {row.label}
                      </span>
                    </div>

                    {row.cells.map((cell, index) => (
                      <ComparisonCell key={`${row.label}-${index}`} state={cell} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-6 text-sm text-slate-300/90 sm:gap-10">
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-amber-400/40 text-amber-300">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth={2.4}
                  stroke="currentColor"
                  className="h-3 w-3"
                  aria-hidden
                >
                  <path d="m5 12.5 4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Included</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center text-slate-300/90">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth={2.2}
                  stroke="currentColor"
                  className="h-3 w-3"
                  aria-hidden
                >
                  <path d="M7 13.5h10" strokeLinecap="round" />
                  <path d="M12 7v13" strokeLinecap="round" />
                </svg>
              </span>
              <span>Limited / varies</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center text-slate-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth={2.2}
                  stroke="currentColor"
                  className="h-3 w-3"
                  aria-hidden
                >
                  <path d="M5 12.5h14" strokeLinecap="round" />
                </svg>
              </span>
              <span>Not the primary focus</span>
            </div>
          </div>

          <section className="mt-10 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-4 text-center text-2xl font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.2rem]">
              <span className={grayText}>Detect</span>
              <span className={grayText}>→</span>
              <span className={grayText}>Understand</span>
              <span className={grayText}>→</span>
              <span className={grayText}>Assign</span>
              <span className={grayText}>→</span>
              <span className={grayText}>Act</span>
              <span className={grayText}>→</span>
              <span className={goldText}>Resolve</span>
            </div>

            <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-relaxed text-slate-400 sm:text-base">
              Comparison represents common ecommerce software categories and typical product
              approaches. Individual product capabilities vary.
            </p>
          </section>
        </SiteContainer>
      </div>

      <SiteFooter />

      <PawScrollButton
        href="/integrations"
        ariaLabel="Go to Integrations"
        position="higher"
        mode="fixed"
        bottomOverrideClassName="bottom-4 sm:bottom-5 lg:bottom-6"
      />
      <ScrollToNextPage prevHref="/product" nextHref="/integrations" />
    </div>
  );
}
