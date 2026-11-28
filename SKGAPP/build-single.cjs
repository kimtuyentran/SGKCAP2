const fs = require("node:fs");
const path = require("node:path");

const read = name => fs.readFileSync(path.join(__dirname, name), "utf8").replace(/\r\n/g, "\n");
const replaceOnce = (html, target, replacement) => {
  if (html.split(target).length !== 2) {
    throw new Error(`Expected exactly one occurrence of: ${target}`);
  }
  return html.replace(target, () => replacement);
};

let html = read("index.html");
const css = read("styles.css");
if (/<\/style\b/i.test(css)) {
  throw new Error("The stylesheet contains a closing style tag.");
}
html = replaceOnce(html, '<link rel="stylesheet" href="styles.css">', `<style>\n${css}\n</style>`);

const scripts = [
  "data-volume1.js", "data-volume2.js", "data-grade7.js", "data-grade8.js", "data-grade9.js",
  "math-format.js", "visuals.js", "visuals-grade7.js", "visuals-grade8.js", "visuals-grade9.js", "app.js", "calculator.js"
].map(name => {
  const source = read(name);
  if (/<\/script\b/i.test(source)) {
    throw new Error(`${name} contains a closing script tag.`);
  }
  html = replaceOnce(html, `  <script defer src="${name}"></script>\n`, "");
  return `<script>\n${source}\n</script>`;
});
html = replaceOnce(html, "</body>", `${scripts.join("\n")}\n</body>`);

const output = path.join(__dirname, "goc-toan.html");
fs.writeFileSync(output, html, "utf8");
console.log(`Created ${output} (${Buffer.byteLength(html, "utf8")} bytes)`);
