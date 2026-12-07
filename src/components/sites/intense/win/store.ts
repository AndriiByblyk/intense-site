// One store for every window on the site (7 Dec 2026): only one window is open
// at a time, any component can open one, and the theme script (site.js) reaches
// the booking window through window.intenseOpenModal.
import { useSyncExternalStore } from "react";
import type { BookingDefaults } from "../BookingForm";

export type WinState =
  | { kind: "booking"; defaults?: BookingDefaults; n: number }
  | { kind: "case"; id: string; n: number }
  | { kind: "review"; index: number; n: number }
  | { kind: "prices"; n: number }
  | null;

type Open =
  | { kind: "booking"; defaults?: BookingDefaults }
  | { kind: "case"; id: string }
  | { kind: "review"; index: number }
  | { kind: "prices" };

let state: WinState = null;
let n = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function openWin(o: Open) {
  n += 1;
  state = { ...o, n } as WinState;
  emit();
}

export function closeWin() {
  if (!state) return;
  state = null;
  emit();
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};

export function useWin(): WinState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => null,
  );
}

// bridge for public/sites/intense/theme/js/site.js (doctor cards)
type IntenseWindow = Window & { intenseOpenModal?: (d?: BookingDefaults) => void };
if (typeof window !== "undefined") {
  (window as IntenseWindow).intenseOpenModal = (d?: BookingDefaults) => openWin({ kind: "booking", defaults: d });
}
