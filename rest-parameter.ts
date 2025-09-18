function sum(...num: number[]) {
  return num.reduce((a, b) => a + b);
}

console.log(sum(1, 3, 4, 5));
