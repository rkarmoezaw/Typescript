"use strict";
let anyObject;
anyObject = { x: 10, y: 115 };
console.log(anyObject);
anyObject = function () {
    //can't invoke
    console.log('hello');
};
let anyThing = {
    x: 10,
    y: 20,
};
console.log(anyThing.x);
const data = { x: 10, y: 20 };
