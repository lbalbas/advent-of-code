const lines = require("fs").readFileSync("input.txt", "utf8").trim().split(/\r?\n/);

const result = () => {
  const counts = new Map();
  for (const item of lines) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  let arr = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  console.log(arr[0], arr[1], arr[2]);
  console.log(arr[0][0] * arr[1][0] * arr[2][0]);
};

result();
