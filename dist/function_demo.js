"use strict";
function greet(message) {
    console.log(message);
}
greet('Hello');
function add(x, y) {
    return x + y;
}
console.log('add', add(20, 10));
const names = ['Alice', 'Bob', 'Eve'];
names.forEach(name => console.log(typeof name));
