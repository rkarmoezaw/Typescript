"use strict";
function getBigger(a, b) {
    return a.length > b.length ? a : b;
}
let x = getBigger('hi', 'hello');
console.log(x);
