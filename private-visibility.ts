class PrivateDemo {
  private data: number = 100;
  #field = 200;

  method() {
    this.#field = 300;
    console.log(this.data, this.#field);
  }
}

let obj: PrivateDemo = new PrivateDemo();
let another: any = obj;
console.log(another.data);
console.log(obj.method());
// console.log(another.method());
// console.log(another.#field);
