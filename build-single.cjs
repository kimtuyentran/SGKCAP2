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
for (const name of ["styles.css", "calculator.css"]) {
  const css = read(name);
  if (/<\/style\b/i.test(css)) {
    throw new Error(`${name} contains a closing style tag.`);
  }
  html = replaceOnce(html, `<link rel="stylesheet" href="${name}">`, `<style>\n${css}\n</style>`);
}

const scripts = [
  "data-volume1.js", "data-volume2.js", "data-grade7.js", "data-grade8.js", "data-grade9.js",
  "math-format.js", "visuals.js", "visuals-grade7.js", "visuals-grade8.js", "visuals-grade9.js",
  "geometry-definitions.js", "geometry-definitions-grade6.js", "geometry-definitions-grade7.js",
  "geometry-definitions-grade8.js", "geometry-definitions-grade9.js",
  "number-definitions-grade6.js", "number-definitions-grade7.js", "number-definitions-grade8.js",
  "number-definitions-grade9.js", "number-definitions-grade6-v2.js", "number-definitions-grade7-v2.js",
  "number-definitions-grade8-v2.js", "number-definitions-grade9-v2.js",
  "exercise-visuals.js", "exercise-visuals-grade6.js", "exercise-visuals-grade7.js",
  "exercise-visuals-grade8.js", "exercise-visuals-grade9.js",
  "exercise-visuals-grade6-v1.js", "exercise-visuals-grade6-v2.js",
  "exercise-visuals-grade7-v1.js", "exercise-visuals-grade7-v2.js",
  "exercise-visuals-grade8-v1.js", "exercise-visuals-grade8-v2.js",
  "exercise-visuals-grade9-v1.js", "exercise-visuals-grade9-v2.js",
  "sgk-exercises-grade6.js", "sgk-exercises-grade7.js", "sgk-exercises-grade8.js", "sgk-exercises-grade9.js",
  "sgk-visuals-grade6.js", "sgk-visuals-grade7.js", "sgk-visuals-grade8.js", "sgk-visuals-grade9.js", "app.js",
  "calculator-engine.js", "calculator-modes.js", "calculator-reference.js", "calculator.js"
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
