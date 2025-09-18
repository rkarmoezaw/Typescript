"use strict";
function greet() {
    console.log('hello');
}
greet.description = 'this function greet hello';
function another() {
    console.log('hello');
}
let fun = greet;
console.log(fun.description);
fun = another;
console.log(fun);
