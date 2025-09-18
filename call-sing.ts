function greet() {
  console.log('hello');
}

greet.description = 'this function greet hello';

type FunwithDescription = {
  (): void;
  description: string;
};

function another() {
  console.log('hello');
}

let fun: FunwithDescription = greet;
console.log(fun.description);

fun = another;
console.log(fun);
