"use strict";
function greet(message) {
    console.log('greet', message);
}
function hello() {
    console.log('Hello');
}
let func;
func = greet;
func('Hi');
func = hello;
func();
