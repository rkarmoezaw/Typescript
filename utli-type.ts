let anyObject: Object;
anyObject = { x: 10, y: 115 };
console.log(anyObject);

anyObject = function () {
  //can't invoke
  console.log('hello');
};

let anyThing: any = {
  x: 10,
  y: 20,
};

console.log(anyThing.x);

const data: unknown = { x: 10, y: 20 };
