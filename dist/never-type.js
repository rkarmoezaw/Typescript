"use strict";
function fail(msg) {
    throw new Error(msg);
}
try {
    fail('hello');
}
catch (e) {
    console.log(e);
}
