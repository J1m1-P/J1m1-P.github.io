import { isFile, resolvePath } from "./terminalFilesystem.js";

const SHORT_OPTIONS = { l: "long", a: "all", h: "humanReadable", 1: "onePerLine" };
const LONG_OPTIONS = { "--all": "all", "--human-readable": "humanReadable", "--help": "help" };
export const LS_FLAGS = ["-l", "-a", "-h", "-1", ...Object.keys(LONG_OPTIONS)];

export const parseLsArguments = (argument) => {
  const options = {};
  const paths = [];
  let pathStart = argument.length;
  let pathEnd = argument.length;
  let optionsEnded = false;

  for (const token of argument.matchAll(/\S+/g)) {
    const value = token[0];
    if (!optionsEnded && value === "--") {
      optionsEnded = true;
    } else if (!optionsEnded && value.startsWith("--")) {
      if (!Object.hasOwn(LONG_OPTIONS, value)) return { error: `ls: unknown option '${value}'. Try 'ls --help'.` };
      options[LONG_OPTIONS[value]] = true;
    } else if (!optionsEnded && value.startsWith("-") && value !== "-") {
      for (const flag of value.slice(1)) {
        if (!Object.hasOwn(SHORT_OPTIONS, flag)) return { error: `ls: unknown option '-${flag}'. Try 'ls --help'.` };
        options[SHORT_OPTIONS[flag]] = true;
      }
    } else {
      if (!paths.length) pathStart = token.index;
      pathEnd = token.index + value.length;
      paths.push(value);
    }
  }

  return { options, path: paths.join(" "), pathStart, pathEnd, optionsEnded };
};

const formatSize = (bytes, humanReadable) => {
  if (!humanReadable || bytes < 1024) return `${bytes} B`;
  const units = ["KiB", "MiB", "GiB"];
  let size = bytes / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit++;
  }
  return `${size.toFixed(1)} ${units[unit]}`;
};

export const listDirectory = (argument, currentPath, files) => {
  const parsed = parseLsArguments(argument);
  if (parsed.error) return { text: parsed.error, error: true };
  const { options, path } = parsed;

  if (options.help) {
    return { text: [
      "Usage: ls [options] [path]",
      "-l  Show aligned type, size, and name columns",
      "-a  Include hidden names (also --all)",
      "-h  Show readable sizes with -l (also --human-readable)",
      "-1  Show one name per line",
      "--  Treat remaining arguments as the path",
      "Combine flags: ls -la, ls -lh, ls -lah projects/",
      "Sizes describe the virtual file's text content in bytes.",
    ].join("\n") };
  }

  const resolved = resolvePath(path, currentPath, files);
  if (!resolved) return { text: `ls: ${path}: No such file or directory`, error: true };

  const file = isFile(resolved.node);
  const entries = file
    ? [[path, resolved.node]]
    : Object.entries(resolved.node).filter(([name]) => options.all || !name.startsWith("."));
  if (!options.long) {
    return { text: entries.map(([name, node]) => `${name}${isFile(node) ? "" : "/"}`)
      .join(options.onePerLine ? "\n" : "  ") };
  }

  const rows = entries.map(([name, node]) => {
    const file = isFile(node);
    return [
      file ? "file" : "dir",
      file ? formatSize(new TextEncoder().encode(node.content).length, options.humanReadable) : "-",
      `${name}${file ? "" : "/"}`,
    ];
  });
  const sizeWidth = Math.max("SIZE".length, ...rows.map((row) => row[1].length));
  return {
    text: [["TYPE", "SIZE", "NAME"], ...rows]
      .map(([type, size, name]) => `${type.padEnd(4)}  ${size.padStart(sizeWidth)}  ${name}`)
      .join("\n"),
    listing: true,
  };
};
