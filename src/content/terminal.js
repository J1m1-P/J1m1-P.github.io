import { projects } from "./projects.js";
import { resume, site } from "./site.js";

const projectFiles = Object.fromEntries(
  projects.map((project) => [
    `${project.id}.txt`,
    {
      content: [
        project.title,
        "",
        project.summary,
        ...(project.metrics ?? []).map(({ value, label }) => `${value} — ${label}`),
        "",
        `Skills: ${project.skills?.join(", ") || "Not listed"}`,
      ].join("\n"),
      url: project.website || project.github || project.news,
    },
  ]),
);

/**
 * Edit the prompt, welcome message, shortcut buttons, and browsable files here.
 * A file is an object with `content`. A folder is an object containing files.
 */
export const terminal = {
  user: "J1m1",
  host: "Terminal",
  welcome: [
    "Welcome to my website.",
    'Type "help" to see the available commands.\n',
    "Try clicking the cats!",
  ],
  // Add one cat emote per string. Visit Home or click the terminal cat to pick one.
  catEmotes: ["≽^•⩊•^≼", "≽^-⩊-^≼", "≽^~⩊~^≼"],
  shortcuts: ["help", "cat about.txt", "cd projects/", "ls -l", "clear", "reboot"],
  files: {
    "about.txt": {
      content: `${site.name}\n${site.intro.role}\n\n${site.about.description}`,
    },
    [resume.fileName]: {
      content: resume.content,
      url: resume.url,
    },
    projects: projectFiles,
  },
};
