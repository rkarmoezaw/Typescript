let arr = [1, 2, 3];
arr.push(4);
// arr.push('a'); cannot be used
console.log(arr);

let arr2: number[] = [1, 2, 3];
arr2.push(4);
console.log(arr2);

let arr3: Array<number> = [1, 2, 3];
arr3.push(4);
console.log(arr3);
