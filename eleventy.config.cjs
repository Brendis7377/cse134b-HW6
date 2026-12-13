module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("styles.css");
    eleventyConfig.addPassthroughCopy("theme.js");
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("resume.pdf");
    eleventyConfig.addPassthroughCopy("project-updates.js");
  
    return {
      dir: {
        input: "src",
        output: "_site",
      },
    };
  };