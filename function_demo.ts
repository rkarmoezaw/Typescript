function greet(message: string): void {
  console.log(message);
}

greet('Hello');

function add(x: number, y: number): number {
  return x + y;
}
console.log('add', add(20, 10));

const names = ['Alice', 'Bob', 'Eve'];
names.forEach(name => console.log(typeof name));
