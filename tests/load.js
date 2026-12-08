// Loads the data and drill files (no DOM needed) into one shared context, in build order.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SRC = path.join(__dirname, "..", "src");
const FILES = [
  "data/questions/helpers.js", "data/questions/week0.js", "data/questions/week1.js", "data/questions/week2.js",
  "data/questions/week3.js", "data/questions/week4.js",
  "data/questions/week5.js", "data/questions/week6.js", "data/questions/week7.js", "data/questions/week8.js", "data/questions/week9.js", "data/questions/week10.js", "data/questions/week11.js", "data/questions/week12.js", "data/mocks.js", "data/predicted-fixed.js", "data/patterns-data.js", "data/patterns2-data.js", "data/patterns3-data.js", "data/ga.js", "data/recall.js",
  "js/drills/helpers.js", "js/drills/week1.js", "js/drills/week2.js", "js/drills/week3.js", "js/drills/week4.js",
  "js/drills/week5.js", "js/drills/week6.js", "js/drills/week7.js", "js/drills/week8.js", "js/drills/week9.js", "js/drills/week10.js", "js/drills/week11.js", "js/drills/week12.js",
];

module.exports = function load() {
  const ctx = vm.createContext({ console });
  const code = FILES.map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n;\n") +
    "\n;({ QS, MOCKS, PAT, PAT2, PAT3, DRILLS, GA, RECALL, SEC_PAT })";
  return vm.runInContext(code, ctx, { filename: "src-bundle.js" });
};
