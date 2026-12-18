// Tells Eleventy to look for Luxon
const { DateTime } = require('luxon');

// Tells Eleventy to look for the RSS plugin
const pluginRss = require("@11ty/eleventy-plugin-rss");

// Tells Eleventy to look for the auto cache buster plugin
const eleventyAutoCacheBuster = require("eleventy-auto-cache-buster");

module.exports = function (eleventyConfig) {
  // This will stop the default behaviour of foo.html being turned into foo/index.html
  eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");

  // This makes the eleventy command quieter (with less detail)
  eleventyConfig.setQuietMode(true);

  // This will make Eleventy not use your .gitignore file to ignore files
  eleventyConfig.setUseGitIgnore(false);

  // This will copy this folder to the output without modifying it at all
  eleventyConfig.addPassthroughCopy("src/assets");
    eleventyConfig.addPassthroughCopy("src/blog/images");

  // Load the RSS plugin
  eleventyConfig.addPlugin(pluginRss);

  // Load the auto cache buster plugin
  eleventyConfig.addPlugin(eleventyAutoCacheBuster);

  // Add the filter "topDate" to simplify the way blog dates are presented at the top of blog posts
  eleventyConfig.addFilter('topDate', (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toLocaleString(DateTime.DATE_MED)
  });

  // Add the filter "latestFive" to collect top five most recent posts
    eleventyConfig.addFilter("getLatestFive", function(value) {
    const converted = value.slice(0, 5);
    return converted;
  });

  // Collect all posts that are markdown files in /src/blog/posts
  eleventyConfig.addCollection('posts', collection => {
      return [...collection.getFilteredByGlob('./src/blog/posts/*.md')].reverse();
    });

  // Returns an array of tag names
  eleventyConfig.addCollection('categories', collection => {
    const gatheredTags = [];

  // Go through every piece of content and grab the tags
  collection.getAll().forEach(item => {
    if (item.data.tags) {
      if (typeof item.data.tags === 'string') {
        gatheredTags.push(item.data.tags);
      } else {
        item.data.tags.forEach(tag => gatheredTags.push(tag));
      }
    }
  });

    return [...new Set(gatheredTags)];
  });

  return {
    // This defines the input and output directories
    dir: {
      input: "src",
      output: "public",
      includes: "_includes",
    },
    markdownTemplateEngine: 'njk',
	  dataTemplateEngine: 'njk',
	  htmlTemplateEngine: 'njk',
  };
};