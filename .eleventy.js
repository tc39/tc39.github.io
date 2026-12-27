const configureEleventy = (eleventyConfig) => {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("favicon*");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@primer/octicons/LICENSE": "assets/licenses/octicons.txt",
  });
  return {
    dir: { input: "./", layouts: "./_layouts", output: "./_site" },
  };
};

export default configureEleventy;
