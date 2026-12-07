const input = require("fs").readFileSync("./input.txt", "utf8").trim().split(/\r?\n/);
console.log(input);
let result = 0;

for (const barcode of input) {
  let l = 1;

  while (l < barcode.length) {
    let pattern = Array.from({ length: l }).fill(null);
    let conflict = false;
    for (let i = 0; i < barcode.length; i++) {
      let char = barcode[i];
      if (char === "?") continue;
      if (pattern[i % l] === null) {
        pattern[i % l] = char;
      } else if (pattern[i % l] !== char) {
        conflict = true;
        l++;
        break;
      }
    }
    if (!conflict) break;
  }
  result += l;
}

console.log(result);
