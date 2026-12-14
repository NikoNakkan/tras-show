// Live show state on Firebase. Layout:
//   /show/state = the ShowState (written by the Ρεζί, read by the studio screen)
//   /show/event = last soundboard cue or banner
//   /show/hidden/{momentId} = true for each cult moment the host removed (moments.html)
import { onValue, ref, runTransaction, set, update } from "firebase/database";
import { FIREBASE_CONFIG } from "../config";
import { database } from "../sync/db";
import { eventChannel, type EventChannel } from "../sync/events";
import type { Unsubscribe } from "../sync/types";
import type { ShowState } from "./types";

export interface ShowStore extends EventChannel {
  /** `onError` fires if the database refuses (e.g. rules not published). */
  onState(cb: (state: ShowState | null) => void, onError?: (e: Error) => void): Unsubscribe;
  setState(state: ShowState): Promise<void>;
  patch(changes: Partial<ShowState> | Record<string, unknown>): Promise<void>;
  /** Add (or take away) points atomically, so two quick taps never lose one. */
  addPoints(team: number, delta: number): Promise<void>;
  /** Ids of the cult moments the host removed. */
  onHidden(cb: (ids: Set<string>) => void, onError?: (e: Error) => void): Unsubscribe;
  setHidden(id: string, hide: boolean): Promise<void>;
}

export function createShowStore(): ShowStore {
  if (!FIREBASE_CONFIG) throw new Error("ΤΡΑΣ ΣΟΟΥ needs FIREBASE_CONFIG in src/config.ts");
  const db = database(FIREBASE_CONFIG);
  return {
    ...eventChannel(db, "show/event"),
    onState(cb, onError) {
      return onValue(
        ref(db, "show/state"),
        (snap) => cb((snap.val() as ShowState | null) ?? null),
        (e) => onError?.(e),
      );
    },
    async setState(state) {
      await set(ref(db, "show/state"), state);
    },
    async patch(changes) {
      await update(ref(db, "show/state"), changes);
    },
    async addPoints(team, delta) {
      await runTransaction(ref(db, `show/state/teams/${team}/score`), (score: unknown) =>
        Math.max(-99, Math.min(999, (Number(score) || 0) + delta)),
      );
    },
    onHidden(cb, onError) {
      return onValue(
        ref(db, "show/hidden"),
        (snap) => cb(new Set(Object.keys((snap.val() as Record<string, boolean> | null) ?? {}))),
        (e) => onError?.(e),
      );
    },
    async setHidden(id, hide) {
      await set(ref(db, `show/hidden/${id}`), hide ? true : null);
    },
  };
}
