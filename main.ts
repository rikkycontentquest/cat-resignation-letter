import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Please accept this letter as my resignation from being your cat; I am keeping the sunniest window as severance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

writeFileSync(target, LINE + "\n", { mode: 0o644 });
chmodSync(target, 0o644);

const written = readFileSync(target);
const expected = Buffer.from(LINE + "\n", "utf8");
if (!written.equals(expected)) {
  process.stderr.write("entry.txt content mismatch: bytes differ from the expected line\n");
  process.exit(1);
}

process.stdout.write(LINE + "\n");
