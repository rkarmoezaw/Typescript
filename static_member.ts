class UniqueId {
  static globalId = 0;
  uniqueId: number;
  constructor() {
    this.uniqueId = ++UniqueId.globalId;
  }

  print() {
    console.log(this.uniqueId);
  }
}

let obj: UniqueId = new UniqueId();
let obj2: UniqueId = new UniqueId();

obj.print();
obj2.print();

console.log(UniqueId.globalId);
