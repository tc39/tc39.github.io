import { hash } from "node:crypto";
import { readFile } from "node:fs/promises";

const assetUrl = async (path) => {
  const contents = await readFile(path);
  const version = hash("sha256", contents).slice(0, 12);
  return `/${path}?v=${version}`;
};

const assets = async () => ({
  script: await assetUrl("assets/js/main.js"),
  style: await assetUrl("assets/css/style.css"),
});

export default assets;
