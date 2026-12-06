import { isFile, resolvePath } from "./terminalFilesystem.js";
import { LS_FLAGS, parseLsArguments } from "./terminalLs.js";

const PATH_COMMANDS = new Set(["ls", "cat", "cd", "open"]);

/** Complete the command or path at the caret, preserving the rest of the input. */
export const completeTerminalInput = ({ input, cursor, currentPath, files, commands }) => {
  const [, leading, command, separator, argument] = input
    .slice(0, cursor)
    .match(/^(\s*)(\S*)(\s+)?([\s\S]*)$/);
  let start;
  let end;
  let candidates;
  let matches;

  if (!separator) {
    start = leading.length;
    end = cursor + input.slice(cursor).match(/^\S*/)[0].length;
    candidates = commands.filter((name) => name.startsWith(command.toLowerCase())).sort();
    matches = candidates;
  } else {
    if (!PATH_COMMANDS.has(command.toLowerCase())) return null;

    let path = argument;
    start = cursor - argument.length;
    if (command.toLowerCase() === "ls") {
      const parsed = parseLsArguments(argument);
      const flag = argument.match(/(?:^|\s)(-\S*)$/)?.[1];
      const endOfOptions = flag === "--" &&
        !parseLsArguments(argument.slice(0, -2)).optionsEnded;
      if (flag && (!parsed.optionsEnded || endOfOptions)) {
        // Valid combined flags also complete to themselves, e.g. -lah → -lah␠.
        candidates = !parsed.error && flag !== "-"
          ? [flag]
          : LS_FLAGS.filter((option) => option.startsWith(flag)).sort();
        matches = candidates;
        start = cursor - flag.length;
        end = cursor + input.slice(cursor).match(/^\S*/)[0].length;
      } else {
        if (parsed.error) return null;
        // A completed path followed by flags needs no further path completion.
        if (parsed.path && parsed.pathEnd < argument.trimEnd().length) return null;
        path = argument.slice(parsed.pathStart);
        start += parsed.pathStart;
      }
    }

    if (!candidates) {
      const slash = path.lastIndexOf("/");
      const directory = path.slice(0, slash + 1);
      const namePrefix = path.slice(slash + 1);
      const resolved = resolvePath(directory, currentPath, files);
      if (!resolved || isFile(resolved.node)) return null;

      const remainingSegment = input.slice(cursor).split("/")[0];
      const remainingPath = command.toLowerCase() === "ls"
        ? remainingSegment.split(/\s+(?=-)/)[0]
        : remainingSegment;
      end = cursor + remainingPath.trimEnd().length;
      matches = Object.entries(resolved.node)
        .filter(([name, node]) => name.startsWith(namePrefix) &&
          (command.toLowerCase() !== "cd" || !isFile(node)))
        .map(([name, node]) => `${name}${isFile(node) ? "" : "/"}`)
        .sort();
      candidates = matches.map((name) => `${directory}${name}`);
    }
  }

  if (!candidates.length) return null;

  let completion = candidates[0];
  for (const candidate of candidates.slice(1)) {
    while (!candidate.startsWith(completion)) completion = completion.slice(0, -1);
  }

  if (candidates.length > 1 && completion.length <= cursor - start) {
    return { input, cursor, matches };
  }

  const suffix = input.slice(end);
  if (completion.endsWith("/") && suffix.startsWith("/")) {
    completion = completion.slice(0, -1);
  } else if (candidates.length === 1 && !completion.endsWith("/") && !suffix) {
    completion += " ";
  }

  return {
    input: input.slice(0, start) + completion + suffix,
    cursor: start + completion.length,
    matches: matches.length > 1 ? matches : [],
  };
};
