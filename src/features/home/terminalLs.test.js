import assert from "node:assert/strict";
import test from "node:test";
import { listDirectory, parseLsArguments } from "./terminalLs.js";

const files = {
  "about.txt": { content: "Hello 🐱" },
  "large.txt": { content: "x".repeat(2048), url: "/download" },
  ".hidden.txt": { content: "Hidden" },
  "my notes.txt": { content: "Notes" },
  "-notes.txt": { content: "Dash" },
  projects: { "robot.txt": { content: "Robot" } },
  empty: {},
};
const ls = (argument = "", currentPath = []) => listDirectory(argument, currentPath, files);

test("plain ls stays compact; -1 puts each name on its own line", () => {
  const names = ["about.txt", "large.txt", "my notes.txt", "-notes.txt", "projects/", "empty/"];
  assert.deepEqual(ls(), { text: names.join("  ") });
  assert.equal(ls("-1").text, names.join("\n"));
  assert.equal(ls("about.txt").text, "about.txt");
});

test("long listings align columns and measure UTF-8 content without inventing metadata", () => {
  const result = ls("-l");
  assert.equal(result.listing, true);
  assert.equal(result.text, [
    "TYPE    SIZE  NAME",
    "file    10 B  about.txt",
    "file  2048 B  large.txt",
    "file     5 B  my notes.txt",
    "file     4 B  -notes.txt",
    "dir        -  projects/",
    "dir        -  empty/",
  ].join("\n"));
});

test("combined and separate flags support readable sizes and hidden entries", () => {
  assert.equal(ls("-lah").text, ls("-l -a -h").text);
  assert.match(ls("-lh").text, /2\.0 KiB\s+large\.txt/);
  assert.match(ls("-la").text, /\.hidden\.txt/);
  assert.doesNotMatch(ls("-l").text, /\.hidden\.txt/);
  assert.equal(ls("--all --human-readable -l").text, ls("-lah").text);
});

test("long listings work on files and nested, relative, absolute, and home paths", () => {
  assert.match(ls("-l projects/").text, /5 B\s+robot\.txt/);
  assert.equal(ls("projects/ -l").text, ls("-l projects/").text);
  assert.match(ls("-l robot.txt", ["projects"]).text, /robot\.txt/);
  for (const path of ["../about.txt", "/about.txt", "~/about.txt"]) {
    assert.match(ls(`-l ${path}`, ["projects"]).text, /10 B/);
  }
  assert.match(ls("-l my notes.txt").text, /5 B\s+my notes\.txt/);
  assert.match(ls("-l -- -notes.txt").text, /4 B\s+-notes\.txt/);
});

test("empty directories, invalid flags, and missing paths have useful results", () => {
  assert.equal(ls("empty").text, "");
  assert.equal(ls("-l empty").text, "TYPE  SIZE  NAME");
  assert.deepEqual(ls("-z"), {
    text: "ls: unknown option '-z'. Try 'ls --help'.", error: true,
  });
  assert.equal(ls("--unknown").error, true);
  assert.equal(ls("-l missing").error, true);
  assert.match(ls("--help").text, /Usage: ls \[options\] \[path\]/);
  assert.equal(parseLsArguments("-alh projects/").path, "projects/");
});
