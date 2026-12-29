const configureEleventy = (eleventyConfig) => {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("favicon*");
  eleventyConfig.addPassthroughCopy("tc39-notes/*_*.html");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@primer/octicons/LICENSE": "assets/licenses/octicons.txt",
    "node_modules/normalize.css/normalize.css": "assets/css/normalize.css",
    "node_modules/normalize.css/LICENSE.md":
      "assets/licenses/normalize.css.txt",
    "node_modules/simple-icons/LICENSE.md": "assets/licenses/simple-icons.txt",
    "node_modules/simple-icons/DISCLAIMER.md":
      "assets/licenses/simple-icons-disclaimer.txt",
  });
  return {
    dir: { input: "./", layouts: "./_layouts", output: "./_site" },
  };
};

export default configureEleventy;
