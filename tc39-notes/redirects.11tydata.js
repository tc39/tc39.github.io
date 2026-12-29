import meetings from "./meetings.json" with { type: "json" };

const redirects = Object.entries(meetings).flatMap(([name, title]) => {
  const url = `https://github.com/tc39/notes/blob/master/meetings/${name.replace("_", "/")}.md`;
  return [`${name}.html`, `${name}/index.html`].map((path) => ({
    path,
    title,
    url,
  }));
});

export default { redirects };
