import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(out, { recursive: true });

  const gameSrc = join(here, "game");
  const shotsSrc = join(here, "screenshots");
  if (!existsSync(join(gameSrc, "index.html"))) {
    throw new Error(`game/index.html not found next to main.ts (${gameSrc})`);
  }
  cpSync(gameSrc, join(out, "game"), { recursive: true });
  if (existsSync(shotsSrc)) {
    cpSync(shotsSrc, join(out, "screenshots"), { recursive: true });
  } else {
    mkdirSync(join(out, "screenshots"), { recursive: true });
  }

  // buildDossier returns the dossier JSON as a string — write it verbatim.
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`escape-room entry written to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier error: ${err.message}`);
  } else {
    console.error(err);
  }
  process.exit(1);
}
