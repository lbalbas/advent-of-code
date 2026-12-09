function turn1sTo9s(target) {
  let string = target.toString();
  return Math.floor(Number(string.replace(/1/g, "9")));
}

function multiplyBy5(target) {
  return target * 5;
}

function divideBy3(target) {
  return Math.floor(target / 3);
}

function append2(target) {
  let string = target.toString();
  return Number(string + "2");
}

function turn0sTo8s(target) {
  let string = target.toString();
  return Number(string.replace(/0/g, "8"));
}

function multiplyBy7(target) {
  return target * 7;
}

function backspace(target) {
  let string = target.toString();
  return Number(string.slice(0, -1));
}

function turnToOctal(target) {
  return Number(target.toString(8));
}

function append9(target) {
  let string = target.toString();
  return Math.floor(Number(string + "9"));
}

let seen = new Set();
let frontier = [0];
let maxPresses = 9999;
let result = 0;

for (let presses = 0; presses <= maxPresses; presses++) {
  let nextFrontier = [];
  for (let number of frontier) {
    if (!seen.has(number) && number <= 9999) {
      seen.add(number);
      result += number;
      nextFrontier.push(turn1sTo9s(number));
      nextFrontier.push(multiplyBy5(number));
      nextFrontier.push(divideBy3(number));
      nextFrontier.push(append2(number));
      nextFrontier.push(turn0sTo8s(number));
      nextFrontier.push(multiplyBy7(number));
      nextFrontier.push(backspace(number));
      nextFrontier.push(turnToOctal(number));
      nextFrontier.push(append9(number));
    }
  }
  frontier = nextFrontier;
}
console.log(seen);
console.log(result);
