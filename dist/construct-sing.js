"use strict";
class Mamal {
    name;
    constructor(name) {
        this.name = name;
        console.log('Mamal', name);
    }
}
class Human extends Mamal {
    name;
    constructor(name) {
        super(name);
        this.name = name;
        console.log('Human', name);
    }
}
let con = Human;
let human = new con('R K');
console.log('human', human);
con = Mamal;
let mamal = new con('Cow');
console.log('mamal', mamal);
