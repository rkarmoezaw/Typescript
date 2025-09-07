//interface can extend
interface Animal {
  name: string;
}

interface Bear extends Animal {
  honey: boolean;
}

const bear: Bear = {
  name: 'bear',
  honey: false,
};

console.log(bear);
