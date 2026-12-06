import assert from "node:assert/strict";
import test from "node:test";
import { completeTerminalInput } from "./terminalCompletion.js";
import { resolvePath } from "./terminalFilesystem.js";

const files = {
  "about.txt": { content: "About" },
  "resume.pdf": { content: "Resume", url: "/resume.pdf" },
  "my notes.txt": { content: "Notes" },
  projects: {
    "robot-arm.txt": { content: "Arm" },
    "robot-car.txt": { content: "Car" },
    hardware: { "board.txt": { content: "Board" } },
  },
};
const commands = ["help", "ls", "cd", "cat", "open", "pwd", "whoami", "clear", "reboot"];
const complete = (input, options = {}) => completeTerminalInput({
  input, cursor: input.length, currentPath: [], files, commands, ...options,
});

test("completes file paths for ls, cat, and open without running a command", () => {
  for (const command of ["ls", "cat", "open"]) {
    assert.deepEqual(complete(`${command} abo`), {
      input: `${command} about.txt `,
      cursor: command.length + 11,
      matches: [],
    });
  }
});

test("cd suggests only directories, while file commands allow directory traversal", () => {
  assert.equal(complete("cd ").input, "cd projects/");
  assert.equal(complete("cd abo"), null);
  for (const command of ["ls", "cat", "open"]) {
    assert.equal(complete(`${command} pro`).input, `${command} projects/`);
    assert.equal(complete(`${command} projects/ha`).input, `${command} projects/hardware/`);
  }
});

test("ambiguous names expand their common prefix and show the matching names", () => {
  const result = complete("cat projects/r");
  assert.equal(result.input, "cat projects/robot-");
  assert.deepEqual(result.matches, ["robot-arm.txt", "robot-car.txt"]);
  assert.deepEqual(complete(result.input), result);
  assert.equal(complete(`${result.input}a`).input, "cat projects/robot-arm.txt ");
});

test("resolves nested, relative, absolute, and home paths from the current directory", () => {
  const currentPath = ["projects", "hardware"];
  for (const [input, expected] of [
    ["cat bo", "cat board.txt "],
    ["cat ./bo", "cat ./board.txt "],
    ["cat ../robot-a", "cat ../robot-arm.txt "],
    ["cat ../../abo", "cat ../../about.txt "],
    ["cat /abo", "cat /about.txt "],
    ["cat ~/abo", "cat ~/about.txt "],
  ]) {
    assert.equal(complete(input, { currentPath }).input, expected);
  }
  assert.deepEqual(resolvePath("~", currentPath, files).parts, []);
  assert.deepEqual(resolvePath("~/projects", currentPath, files).parts, ["projects"]);
  assert.deepEqual(resolvePath("../../..", currentPath, files).parts, []);
});

test("completes command names and preserves existing arguments", () => {
  assert.equal(complete("he").input, "help ");
  assert.equal(complete("OP").input, "open ");
  assert.deepEqual(complete("c").matches, ["cat", "cd", "clear"]);
  assert.equal(complete("ca about.txt", { cursor: 2 }).input, "cat about.txt");
  assert.equal(complete("cat about.txt", { cursor: 0 }).input, "cat about.txt");
});

test("completes at the caret without losing a following path or adding duplicate slashes", () => {
  const input = "cat pro/hardware/board.txt";
  const result = complete(input, { cursor: 7 });
  assert.equal(result.input, "cat projects/hardware/board.txt");
  assert.equal(result.cursor, "cat projects".length);
  assert.equal(complete("cat abot.txt", { cursor: 7 }).input, "cat about.txt ");
  assert.equal(complete("cat about.txt", { cursor: 4 }).input, "cat about.txt");
});

test("handles spaces in filenames, leading whitespace, and case-sensitive paths", () => {
  assert.equal(complete("cat my n").input, "cat my notes.txt ");
  assert.equal(complete("  cat   abo").input, "  cat   about.txt ");
  assert.equal(complete("CAT abo").input, "CAT about.txt ");
  assert.equal(complete("cat Abo"), null);
});

test("empty input lists commands; empty arguments list the current directory", () => {
  assert.deepEqual(complete("").matches, [...commands].sort());
  assert.deepEqual(complete("ls ").matches, ["about.txt", "my notes.txt", "projects/", "resume.pdf"]);
});

test("unsupported commands and missing paths leave the input alone", () => {
  for (const input of ["unknown", "help abo", "cat missing", "cat missing/", "cat about.txt/"]) {
    assert.equal(complete(input), null);
  }
  assert.equal(resolvePath("constructor", [], files), null);
});

test("ls completes paths after single, separate, combined, and long flags", () => {
  for (const flags of ["-l", "-l -h", "-lah", "--all -l", "-l --"]) {
    assert.equal(complete(`ls ${flags} pro`).input, `ls ${flags} projects/`);
    assert.equal(complete(`ls ${flags} projects/ha`).input, `ls ${flags} projects/hardware/`);
  }
  assert.deepEqual(complete("ls -l ").matches, complete("ls ").matches);
  assert.equal(complete("ls -l ../abo", { currentPath: ["projects"] }).input, "ls -l ../about.txt ");
  assert.equal(complete("ls -l abo -h", { cursor: 9 }).input, "ls -l about.txt -h");
  assert.equal(complete("ls -z abo"), null);
});

test("ls completes options and lists choices for ambiguous option prefixes", () => {
  assert.equal(complete("ls -l").input, "ls -l ");
  assert.equal(complete("ls -lah").input, "ls -lah ");
  assert.equal(complete("ls --al").input, "ls --all ");
  assert.equal(complete("ls --").input, "ls -- ");
  assert.deepEqual(complete("ls --h").matches, ["--help", "--human-readable"]);
  assert.ok(complete("ls -").matches.includes("-l"));
  assert.equal(complete("cat -l"), null);
});

test("ls keeps dash-prefixed filenames as paths after --", () => {
  const dashFiles = { "-notes.txt": { content: "Notes" } };
  assert.equal(complete("ls -l -- -no", { files: dashFiles }).input, "ls -l -- -notes.txt ");
});

test("file commands preserve filename completion rules around dash-prefixed words", () => {
  const spacedFiles = { "my notes -draft.txt": { content: "Notes" } };
  assert.equal(complete("cat my n -draft.txt", { cursor: 8, files: spacedFiles }).input,
    "cat my notes -draft.txt ");
});
