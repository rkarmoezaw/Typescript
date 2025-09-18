class Something {
  constructor(public name: string) {
    console.log(name);
  }
}

let clazz = Something;
let obj = new clazz('Hello');

console.log(obj);
