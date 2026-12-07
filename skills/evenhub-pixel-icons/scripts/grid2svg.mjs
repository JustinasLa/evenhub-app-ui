#!/usr/bin/env node

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SIZE = 16;
const UNIT = 2;
const FILL = "#232323";

function usage(stream = process.stderr) {
  stream.write(
    "usage: node grid2svg.mjs <input.grid> [--output <icon.svg>] [--allow-edge]\n",
  );
}

function exitWith(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
let input;
let output;
let allowEdge = false;

for (let index = 0; index < args.length; index++) {
  const argument = args[index];
  if (argument === "--help" || argument === "-h") {
    usage(process.stdout);
    process.exit(0);
  } else if (argument === "--allow-edge") {
    allowEdge = true;
  } else if (argument === "--output" || argument === "-o") {
    output = args[++index];
    if (!output || output.startsWith("-")) {
      exitWith(`${argument} requires a file path`);
    }
  } else if (argument.startsWith("-")) {
    exitWith(`unknown option: ${argument}`);
  } else if (input) {
    exitWith(`unexpected argument: ${argument}`);
  } else {
    input = argument;
  }
}

if (!input) {
  usage();
  process.exit(1);
}

let source;
try {
  source = readFileSync(input, "utf8");
} catch (error) {
  exitWith(`cannot read ${input}: ${error.message}`);
}

// Accept one initial UTF-8 BOM, trailing whitespace on each row, and trailing
// blank lines. Interior blank lines remain invalid.
const lines = source
  .replace(/^\uFEFF/, "")
  .split(/\r?\n/)
  .map((line) => line.trimEnd());
while (lines.length > 0 && lines[lines.length - 1] === "") {
  lines.pop();
}

if (lines.length !== SIZE) {
  exitWith(`grid must have ${SIZE} rows; found ${lines.length}`);
}

for (const [index, line] of lines.entries()) {
  if (line.length !== SIZE) {
    exitWith(`row ${index + 1} must have ${SIZE} cells; found ${line.length}`);
  }
  if (/[^#.]/.test(line)) {
    exitWith(`row ${index + 1} contains characters other than "#" and "."`);
  }
}

if (!lines.some((line) => line.includes("#"))) {
  exitWith("grid is empty");
}

if (!allowEdge) {
  const touchesEdge =
    lines[0].includes("#") ||
    lines[SIZE - 1].includes("#") ||
    lines.some((line) => line[0] === "#" || line[SIZE - 1] === "#");
  if (touchesEdge) {
    exitWith("filled cells touch the outer edge; revise or pass --allow-edge");
  }
}

// Emit every horizontal run as a subpath of one <path>. Separate shapes
// anti-alias their shared edges independently, which leaves hairline seams
// when the 32x32 icon is scaled to its 24x24 display size.
const runs = [];
for (let row = 0; row < SIZE; row++) {
  for (let column = 0; column < SIZE; ) {
    if (lines[row][column] !== "#") {
      column++;
      continue;
    }

    let width = 1;
    while (column + width < SIZE && lines[row][column + width] === "#") {
      width++;
    }

    const x = column * UNIT;
    const y = row * UNIT;
    runs.push(`M${x} ${y}H${x + width * UNIT}V${y + UNIT}H${x}Z`);
    column += width;
  }
}

const svg = [
  '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">',
  `  <path d="${runs.join("")}" fill="${FILL}"/>`,
  "</svg>",
  "",
].join("\n");

if (output) {
  try {
    const inputStat = statSync(input, { bigint: true });
    const outputStat = statSync(output, { bigint: true, throwIfNoEntry: false });
    // File identity also catches hard links, symlinks, and differently cased paths.
    if (outputStat && `${inputStat.dev}:${inputStat.ino}` === `${outputStat.dev}:${outputStat.ino}`) {
      exitWith("output must not overwrite the input grid");
    }
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, svg, "utf8");
  } catch (error) {
    exitWith(`cannot write ${output}: ${error.message}`);
  }
  console.log(`wrote ${output} (${runs.length} runs)`);
} else {
  process.stdout.write(svg);
}
