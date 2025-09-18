function getBigger<T extends { length: number }>(a: T, b: T): T {
  return a.length > b.length ? a : b;
}

let x = getBigger('hi', 'hello');

console.log(x);
