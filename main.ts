// Apakah semua air sama? — one-line answer, written to /output/entry.txt
// The program is deterministic: it always writes the same line, from any
// working directory, because it targets the absolute /output path.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak sama: di lab semua air cuma H2O, tapi di kasir air keran gratis dan air botol Rp10 ribu — yang beda cuma label dan gengsinya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
