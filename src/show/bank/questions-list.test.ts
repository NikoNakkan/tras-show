// Writes ΕΡΩΤΗΣΕΙΣ.md: every question with its answer and info card, for the host to read.
import { writeFileSync } from "node:fs";
import { it } from "vitest";
import { CHOICE } from "./choice";
import { FINISH } from "./finish";
import { CHOICE_INFO, FINISH_INFO, ORDER_INFO } from "./info";
import { ORDER } from "./order";
import { FINISH_SAY } from "./say-finish";
import { choiceSay, orderSay } from "../../rezi/say";
import type { Info } from "../types";

const card = (i?: Info) =>
  i ? [i.show, i.channel, i.year].filter(Boolean).join(" · ") + (i.who ? ` · ${i.who}` : "") + (i.actor ? ` (${i.actor})` : "") : "";

it.skipIf(!process.env.WRITE_LIST)("writes the question list", () => {
  const out: string[] = ["# ΤΡΑΣ ΣΟΟΥ: όλες οι ερωτήσεις", ""];
  out.push(`## Συμπλήρωσε τη φράση (${FINISH.length})`, "");
  FINISH.forEach((f, n) => {
    const i = FINISH_INFO[f.id];
    out.push(`${n + 1}. 📣 ${FINISH_SAY[f.id] ?? ""}  `, `   «${f.start.replace(/…$/, "")}…» → **${f.end}**  `, `   Λάθος: ${f.wrong.join(" / ")}  `, `   ${card(i)}${i?.fact ? ` · 💡 ${i.fact}` : ""}`, "");
  });
  out.push(`## Πολλαπλή επιλογή (${CHOICE.length})`, "");
  CHOICE.forEach((c, n) => {
    out.push(`${n + 1}. 📣 ${choiceSay(CHOICE_INFO[c.id])}  `, `   ${c.q} → **${c.a[0]}**  `, `   Λάθος: ${c.a.slice(1).join(" / ")}  `, `   ${card(CHOICE_INFO[c.id])} · 💡 ${c.fact}`, "");
  });
  out.push(`## Βάλε στη σειρά (${ORDER.length})`, "");
  ORDER.forEach((o, n) => {
    out.push(`${n + 1}. 📣 ${orderSay(o)}  `, `   ${o.entries.map((e) => `${e.label} (${e.when})`).join(" → ")}  `, `   💡 ${ORDER_INFO[o.id]?.fact ?? ""}`, "");
  });
  writeFileSync("ΕΡΩΤΗΣΕΙΣ.md", out.join("\n"), "utf8");
});
