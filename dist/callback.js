"use strict";
function hello() {
    console.log('hello');
}
function delayCallback(callback) {
    setTimeout(callback, 1000);
}
delayCallback(hello);
const add = (x, y) => x + y;
const sub = (x, y) => x - y;
let fun = add;
console.log(add(2, 3));
fun = sub;
console.log(sub(3, 5));
