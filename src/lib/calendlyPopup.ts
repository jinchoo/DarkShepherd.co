// Calendly popup logic intentionally removed.
// The CTA now opens the booking page via a direct link:
// https://calendly.com/jin-darkshepherd/30min

export async function loadCalendlyWidgetScript(): Promise<void> {
  // no-op (popup removed)
}

export async function openCalendlyPopup(eventUrl: string): Promise<void>;
export async function openCalendlyPopup(): Promise<void> {
  // no-op (popup removed)
}

export function closeCalendlyPopup(): void {
  // no-op (popup removed)
}

export function isCalendlyReady(): boolean {
  return false;
}

export function subscribeCalendlyReady(listener: () => void): () => void;
export function subscribeCalendlyReady(): () => void {
  return () => {};
}

