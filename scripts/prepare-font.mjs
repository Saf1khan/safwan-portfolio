import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";

// Fontshare permits website self-hosting but restricts repository distribution.
const destination = "public/cabinet-grotesk.woff2";
if (!existsSync(destination)) {
  try {
    const response = await fetch("https://api.fontshare.com/v2/fonts/download/cabinet-grotesk", {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const font = execFileSync("tar", [
      "-xOf", "-", "CabinetGrotesk_Complete/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2",
    ], { input: Buffer.from(await response.arrayBuffer()) });
    if (font.toString("ascii", 0, 4) !== "wOF2") throw new Error("Invalid WOFF2 file");
    writeFileSync(destination, font);
  } catch (error) {
    console.warn("Using Fontshare stylesheet instead of local Cabinet Grotesk.", error.message);
  }
}
