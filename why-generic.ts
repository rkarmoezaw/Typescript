type Box = {
  value: number;
};

type Boxstr = {
  value: string;
};

let Box1: Box = { value: 3 };
let Box2: Boxstr = { value: 'hello' };

type GenBox<T> = {
  value: T;
};

let Box3: GenBox<number> = { value: 3 };
let Box4: GenBox<string> = { value: 'h3llo' };

console.log(Box3, Box4);
