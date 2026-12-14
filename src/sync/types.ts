// Shared sync types.

/** Soundboard cues and banners the Ρεζί sends to the studio screen. */
export type CueKind = "applause" | "boo" | "airhorn" | "drumroll" | "ding" | "buzzer" | "fanfare" | "banner";

export interface ShowEvent {
  id: string;
  kind: CueKind;
  /** Banner text ("ΕΚΤΑΚΤΟ: …"). */
  text?: string;
  at: number;
}

export type Unsubscribe = () => void;
