import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Shared share-card renderer: the ladder on paper, one blue word. */
export const OG_SIZE = { width: 1200, height: 630 };

export async function ogFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [light, italic, regular, sans] = await Promise.all([
    readFile(join(dir, "newsreader-latin-300-normal.woff")),
    readFile(join(dir, "newsreader-latin-400-italic.woff")),
    readFile(join(dir, "newsreader-latin-400-normal.woff")),
    readFile(join(dir, "public-sans-latin-600-normal.woff")),
  ]);
  return [
    { name: "Newsreader", data: light, weight: 300 as const, style: "normal" as const },
    { name: "Newsreader", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Newsreader", data: italic, weight: 400 as const, style: "italic" as const },
    { name: "Public Sans", data: sans, weight: 600 as const, style: "normal" as const },
  ];
}

export function LadderCard({ kicker, foot }: { kicker: string; foot: string }) {
  const rung = { display: "flex", lineHeight: 0.98, whiteSpace: "nowrap" } as const;
  return (
    <div
      style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", background: "#f3efe6", color: "#16130e",
        padding: "64px 72px", fontFamily: "Newsreader",
      }}
    >
      <div style={{ display: "flex", fontFamily: "Public Sans", fontSize: 22, letterSpacing: 2, color: "#4b463d" }}>
        {kicker.toUpperCase()}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 100, fontWeight: 300, letterSpacing: -3 }}>
        <div style={{ ...rung, color: "#6b655a", gap: 26 }}>
          <span>Resist.</span>
          <span>Reform.</span>
          <span>Re-create.</span>
        </div>
        <div style={{ ...rung, color: "#2438a6", fontStyle: "italic", fontWeight: 400, borderBottom: "4px solid #2438a6", paddingBottom: 6, alignSelf: "flex-start" }}>
          Reimagine.
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#16130e" }}>
        <span>{foot}</span>
        <span style={{ fontFamily: "Public Sans", fontSize: 22, color: "#4b463d" }}>thefourthr.now</span>
      </div>
    </div>
  );
}

/** First Question's share card: the name, the tagline in blue, the count of problems. */
export function QuestionCard({ name, tagline, foot }: { name: string; tagline: string; foot: string }) {
  return (
    <div
      style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", background: "#f3efe6", color: "#16130e",
        padding: "64px 72px", fontFamily: "Newsreader",
      }}
    >
      <div style={{ display: "flex", fontFamily: "Public Sans", fontSize: 22, letterSpacing: 2, color: "#4b463d" }}>
        THE FIRST WORK OF THE FOURTH R
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 300, letterSpacing: -5, lineHeight: 0.95 }}>{name}</div>
        <div style={{ display: "flex", fontSize: 54, fontStyle: "italic", color: "#2438a6", marginTop: 18 }}>{tagline}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#16130e" }}>
        <span>{foot}</span>
        <span style={{ fontFamily: "Public Sans", fontSize: 22, color: "#4b463d" }}>thefourthr.now</span>
      </div>
    </div>
  );
}
