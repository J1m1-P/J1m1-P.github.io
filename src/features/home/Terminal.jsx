import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { terminal } from "../../content/terminal.js";
import { completeTerminalInput } from "./terminalCompletion.js";
import { isFile, resolvePath } from "./terminalFilesystem.js";
import { listDirectory } from "./terminalLs.js";

const COMMANDS = {
  help: "Show available commands",
  ls: "List files (ls -l: details, -h: readable sizes, -a: hidden, -1: one per line)",
  cd: "Change directory",
  cat: "Read a file",
  open: "Open a file's configured link",
  pwd: "Print the current directory",
  whoami: "Print the current user",
  clear: "Clear the terminal",
  reboot: "Reload the portfolio",
};

const CAT_IMAGES = [
  "/images/cats/protected/white-lying.png",
  "/images/cats/protected/calico-lying.png",
  "/images/cats/protected/gray-lying.png",
];

const createWelcomeEntry = (previousEmote) => {
  const { welcome, catEmotes } = terminal;
  const choices = catEmotes.filter((emote) => emote !== previousEmote);
  const catEmote = choices[Math.floor(Math.random() * choices.length)] ?? previousEmote;
  const welcomeText = welcome.join("\n");

  return {
    id: 0,
    catEmote,
    result: { text: catEmote ? `${welcomeText} ${catEmote}` : welcomeText },
  };
};

const pathLabel = (parts) => (parts.length ? `~/${parts.join("/")}` : "~");

const TerminalOutput = ({ result }) => {
  if (!result) return null;

  return (
    <div className={result.error ? "terminal-error" : "terminal-output"}>
      {result.listing ? (
        <pre className="terminal-listing" tabIndex={0} aria-label="Directory listing">
          {result.text}
        </pre>
      ) : result.text}
      {result.url && (
        <>
          {" "}
          <a href={result.url} target="_blank" rel="noreferrer">
            Open link ↗
          </a>
        </>
      )}
    </div>
  );
};

const Terminal = () => {
  const [catImage] = useState(
    () => CAT_IMAGES[Math.floor(Math.random() * CAT_IMAGES.length)],
  );
  const [currentPath, setCurrentPath] = useState([]);
  const [user, setUser] = useState(terminal.user);
  const [host, setHost] = useState(terminal.host);
  const [history, setHistory] = useState(() => [createWelcomeEntry()]);
  const lastEntry = history.at(-1);
  const [input, setInput] = useState("");
  const [completions, setCompletions] = useState([]);
  const nextId = useRef(1);
  const completionCursor = useRef(null);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  const clickCat = () => {
    const welcomeEntry = createWelcomeEntry(history[0]?.catEmote);
    setHistory((items) => [
      welcomeEntry,
      ...(items[0]?.id === welcomeEntry.id ? items.slice(1) : items),
    ]);

    if (input === "") {
      setInput("meow");
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history, completions]);

  useLayoutEffect(() => {
    if (completionCursor.current === null) return;
    inputRef.current?.setSelectionRange(completionCursor.current, completionCursor.current);
    completionCursor.current = null;
  }, [input, completions]);

  const completeInput = (event) => {
    if (event.key !== "Tab") {
      setCompletions((items) => items.length ? [] : items);
      return;
    }
    if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    if (
      event.nativeEvent.isComposing ||
      event.currentTarget.selectionStart !== event.currentTarget.selectionEnd
    ) return;

    const completion = completeTerminalInput({
      input,
      cursor: event.currentTarget.selectionStart,
      currentPath,
      files: terminal.files,
      commands: Object.keys(COMMANDS),
    });
    setCompletions(completion?.matches ?? []);
    if (!completion) return;
    completionCursor.current = completion.cursor;
    setInput(completion.input);
  };

  const runCommand = (rawCommand) => {
    setCompletions([]);
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const [command, ...args] = trimmed.split(/\s+/);
    const argument = args.join(" ");
    let result;

    switch (command.toLowerCase()) {
      case "help":
        result = {
          text: [
            ...Object.entries(COMMANDS)
              .map(([name, description]) => `${name.padEnd(7)} ${description}`),
            "",
            "Press Tab to complete commands and paths; matching names appear below.",
            "Use Shift+Tab to move focus out of the input.",
          ].join("\n"),
        };
        break;
      case "pwd":
        result = {
          text: `/home/${user}/${currentPath.join("/")}`.replace(/\/$/, ""),
        };
        break;
      case "whoami":
        result = { text: user };
        break;
      case "meow":
        setUser("Cat");
        setHost("Meow");
        result = { text: "" };
        break;
      case "ls": {
        result = listDirectory(argument, currentPath, terminal.files);
        break;
      }
      case "cd": {
        const resolved = resolvePath(argument || "~", currentPath, terminal.files);
        if (!resolved) {
          result = { text: `cd: ${argument}: No such directory`, error: true };
        } else if (isFile(resolved.node)) {
          result = { text: `cd: ${argument}: Not a directory`, error: true };
        } else {
          setCurrentPath(resolved.parts);
          result = { text: "" };
        }
        break;
      }
      case "cat":
      case "open": {
        const resolved = resolvePath(argument, currentPath, terminal.files);
        if (!argument || !resolved) {
          result = {
            text: `${command}: ${argument || "missing file"}: No such file`,
            error: true,
          };
        } else if (!isFile(resolved.node)) {
          result = { text: `${command}: ${argument}: Is a directory`, error: true };
        } else if (command === "open" && !resolved.node.url) {
          result = { text: `open: ${argument}: No link configured`, error: true };
        } else if (command === "open") {
          result = { text: "Ready to open:", url: resolved.node.url };
        } else {
          result = { text: resolved.node.content, url: resolved.node.url };
        }
        break;
      }
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "reboot":
        result = { text: "Rebooting..." };
        window.setTimeout(() => window.location.reload(), 1000);
        break;
      default:
        result = { text: `${command}: command not found`, error: true };
    }

    setHistory((items) => [
      ...items,
      {
        id: nextId.current++,
        command: trimmed,
        user,
        host,
        path: pathLabel(currentPath),
        result,
      },
    ]);
    setInput("");
  };

  return (
    <div className="terminal-shell">
      <button
        className="terminal-cat"
        type="button"
        aria-label="Change the terminal cat symbol"
        onClick={clickCat}
      >
        <img src={catImage} alt="" />
      </button>

      <section
        className="terminal-panel"
        aria-label="Interactive portfolio terminal"
        onClick={() => inputRef.current?.focus()}
      >
        <header className="terminal-toolbar">
          <svg className="terminal-icon" viewBox="0 0 20 16" aria-hidden="true">
            <path d="m2 3 5 5-5 5m7 0h9" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span className="terminal-title">
            {user}@{host}: {pathLabel(currentPath)}
          </span>
          <span className="terminal-ready" aria-hidden="true">
            <span key={lastEntry?.id} className="terminal-led" data-active={!!lastEntry?.command} />
            <span>SYS_READY</span>
          </span>
        </header>

        <div className="terminal-body" ref={bodyRef}>
          {history.map((entry) => (
            <div className="terminal-entry" key={entry.id}>
              {entry.command && (
                <div>
                  <span className="terminal-prompt">
                    {entry.user}@{entry.host}:{entry.path}$
                  </span>{" "}
                  {entry.command}
                </div>
              )}
              <TerminalOutput result={entry.result} />
            </div>
          ))}

          <form
            className="terminal-form"
            onSubmit={(event) => {
              event.preventDefault();
              runCommand(input);
            }}
          >
            <label htmlFor="terminal-command">
              {user}@{host}:{pathLabel(currentPath)}$
            </label>
            <input
              id="terminal-command"
              ref={inputRef}
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setCompletions([]);
              }}
              onKeyDown={completeInput}
              onClick={() => setCompletions([])}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              aria-label="Terminal command"
              aria-keyshortcuts="Tab"
            />
          </form>
          <div className="terminal-completions" role="status" aria-live="polite" aria-atomic="true">
            {completions.join("  ")}
          </div>
        </div>

        <div className="terminal-suggestions" role="group" aria-label="Suggested commands">
          {terminal.shortcuts.map((command) => (
            <button type="button" onClick={() => runCommand(command)} key={command}>
              {command}
            </button>
          ))}
        </div>
        <footer className="terminal-status" aria-hidden="true">
          <span>UTF-8</span>
          <span>REV_01</span>
        </footer>
      </section>
    </div>
  );
};

export default Terminal;
