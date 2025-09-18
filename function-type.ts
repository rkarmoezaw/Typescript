function greet(message: string): void {
  console.log('greet', message);
}

function hello() {
  console.log('Hello');
}

let func: Function;
func = greet;
func('Hi');
func = hello;
func();
