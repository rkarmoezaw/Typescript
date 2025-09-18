class Box<T> {
  value: T;
  constructor(value: T) {
    this.value = value;
  }
}

let box = new Box<string>('hello');
console.log(box.value);
