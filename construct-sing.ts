class Mamal {
  constructor(public name: string) {
    console.log('Mamal', name);
  }
}

class Human extends Mamal {
  constructor(public name: string) {
    super(name);
    console.log('Human', name);
  }
}

type Con = {
  new (name: string): Mamal;
};

let con = Human;
let human = new con('R K');
console.log('human', human);

con = Mamal;
let mamal = new con('Cow');
console.log('mamal', mamal);
