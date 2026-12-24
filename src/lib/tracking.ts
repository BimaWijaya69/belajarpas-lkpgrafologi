export type TrackEvent = "PageView" | "QuizStart" | "QuizCompleted" | "Lead";

// Simulasi Meta Pixel: cukup tampil di console browser.
export function track(event: TrackEvent) {
  console.log(`[tracking] ${event}`);
}