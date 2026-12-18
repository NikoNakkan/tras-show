// One lookup for the info card beside every question.
import type { Info, Round } from "../types";
import { FINISH_INFO } from "./info-finish";
import { CHOICE_INFO, ORDER_INFO } from "./info-other";

const BY_ROUND: Partial<Record<Round, Record<string, Info>>> = { finish: FINISH_INFO, choice: CHOICE_INFO, order: ORDER_INFO };

export function infoFor(round: Round, id: string): Info | undefined {
  return BY_ROUND[round]?.[id];
}

export { CHOICE_INFO, FINISH_INFO, ORDER_INFO };
