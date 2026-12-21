import { existsSync, writeFileSync } from "node:fs";
import { unzipSync } from "fflate";

// Fontshare permits website self-hosting but restricts repository distribution.
const destination = "public/cabinet-grotesk.woff2";
if (!existsSync(destination)) {
  try {
    const response = await fetch("https://api.fontshare.com/v2/fonts/download/cabinet-grotesk", {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    // Fontshare serves ZIP files. GNU tar on Linux cannot extract them.
    const archive = new Uint8Array(await response.arrayBuffer());
    const files = unzipSync(archive, {
      filter: ({ name }) => name.endsWith("/CabinetGrotesk-Variable.woff2"),
    });
    const [entry] = Object.values(files);
    if (!entry) throw new Error("Cabinet Grotesk variable font missing from ZIP");
    const font = Buffer.from(entry);
    if (font.length < 48 || font.toString("ascii", 0, 4) !== "wOF2" ||
        font.readUInt32BE(8) !== font.length) {
      throw new Error("Invalid WOFF2 file");
    }
    writeFileSync(destination, font);
    console.log(`Prepared ${destination} (${font.length} bytes).`);
  } catch (error) {
    console.warn("Using Fontshare stylesheet instead of local Cabinet Grotesk.", error.message);
  }
}
