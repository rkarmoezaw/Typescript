interface Positions {
  x: number;
  y: number;
}

//Can be redifined
interface Positions {
  z: number;
}

let point: Positions = { x: 10, y: 10, z: 20 };
console.log(point);

interface ToDo {
  id: string;
  title: string;
}

let Todos: ToDo[] = [
  {
    id: '1',
    title: 'Learn Js',
  },
  {
    id: '2',
    title: 'Learn Ts',
  },
];

console.log(Todos[0].title);
