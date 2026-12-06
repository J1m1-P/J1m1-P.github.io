export const isFile = (node) => Object.hasOwn(node, "content");

export const resolvePath = (input, currentPath, files) => {
  const fromRoot = input?.startsWith("/") || input === "~" || input?.startsWith("~/");
  const parts = fromRoot ? [] : [...currentPath];

  for (const part of (input || "").split("/")) {
    if (!part || part === "." || part === "~") continue;
    if (part === "..") parts.pop();
    else parts.push(part);
  }

  let node = files;
  for (const part of parts) {
    if (isFile(node) || !Object.hasOwn(node, part)) return null;
    node = node[part];
  }

  return { node, parts };
};
