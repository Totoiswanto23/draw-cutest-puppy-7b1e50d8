// Draw the Cutest Puppy — entry program.
//
// This program hands the judge one picture: entry.png, a golden
// retriever puppy generated for this bounty with an image model.
// The bundled picture is 1024x1024 and 412,919 bytes, well inside
// the gate — the checks below are here to catch a bad file if the
// picture is ever swapped for another one.
// All it does is place an exact copy at $MAKEFUN_OUTPUT_DIR/entry.png,
// after checking the picture fits the gate (a whole PNG, at most
// 1 MiB, at most 1024 by 1024 pixels).
//
// It runs on Node 22 using only the standard library, makes no
// network calls, and is deterministic: every run writes the same
// bytes, so two runs in a row produce identical files.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1048576;
const LIMIT_SIDE = 1024;

const folder = fileURLToPath(new URL(".", import.meta.url));
const picture = join(folder, "entry.png");

const destDir = process.env.MAKEFUN_OUTPUT_DIR;
if (destDir === undefined || destDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set — nothing to write to");
}
const dest = join(destDir, "entry.png");

function checkPicture(data) {
  if (data.length > LIMIT_BYTES) {
    throw new Error(`entry.png is ${data.length} bytes, above the 1 MiB gate`);
  }
  const magic = Buffer.from("89504e470d0a1a0a", "hex");
  if (!data.subarray(0, magic.length).equals(magic)) {
    throw new Error("entry.png does not start with a PNG signature");
  }
  // The first chunk must be IHDR (bytes 12-16), which is where the
  // width/height below come from; a file with a different first chunk
  // is not a well-formed PNG.
  if (data.subarray(12, 16).toString("latin1") !== "IHDR") {
    throw new Error("entry.png has no IHDR chunk where one is required");
  }
  const wide = data.readUInt32BE(16);
  const tall = data.readUInt32BE(20);
  if (wide === 0 || tall === 0) {
    throw new Error("entry.png has a zero width or height");
  }
  // A whole PNG ends with the 12-byte IEND chunk; a truncated file
  // that is missing it must not pass the gate.
  const iend = Buffer.from("0000000049454e44ae426082", "hex");
  if (data.length < 12 || !data.subarray(data.length - 12).equals(iend)) {
    throw new Error("entry.png is truncated: no IEND chunk at the end");
  }
  if (wide > LIMIT_SIDE || tall > LIMIT_SIDE) {
    throw new Error(`entry.png is ${wide}x${tall}, above the 1024x1024 gate`);
  }
  return { wide, tall };
}

const data = readFileSync(picture);
const { wide, tall } = checkPicture(data);
console.log(`entry.png: ${wide}x${tall}, ${data.length} bytes — fits the gate`);

mkdirSync(destDir, { recursive: true });
copyFileSync(picture, dest);

const again = readFileSync(dest);
if (!again.equals(data)) {
  throw new Error("copy check failed: the written entry.png is not identical");
}
console.log(`wrote ${dest} (${again.length} bytes), copy verified identical`);
