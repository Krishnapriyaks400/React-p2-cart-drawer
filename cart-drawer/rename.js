const fs = require("fs");
const path = require("path");

// Rename JS
const jsDir = path.join(__dirname, "build/static/js");
const jsFile = fs
  .readdirSync(jsDir)
  .find((f) => f.startsWith("main") && f.endsWith(".js"));
fs.renameSync(path.join(jsDir, jsFile), path.join(jsDir, "cart-drawer.js"));

// Rename CSS
const cssDir = path.join(__dirname, "build/static/css");
const cssFile = fs
  .readdirSync(cssDir)
  .find((f) => f.startsWith("main") && f.endsWith(".css"));
fs.renameSync(path.join(cssDir, cssFile), path.join(cssDir, "cart-drawer.css"));

console.log("Renamed to cart-drawer.js and cart-drawer.css");
