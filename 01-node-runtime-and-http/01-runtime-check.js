import os from "os";

console.log("Node Version:", process.version);
console.log("Platform & CPU Cores:", os.platform(), os.cpus().length);
console.log("Current Working Directory:", process.cwd());

// Deliberate proof: browser globals do NOT exist in Node.js
try {
  console.log(window.location.href);
} catch (err) {
  console.error("Expected Runtime Guard ->", err.name + ":", err.message);
}
