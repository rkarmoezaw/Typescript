type Position = {
  x: number;
  y: number;
};

function showPos({ x, y }: Position) {
  console.log(x, y);
}

showPos({ x: 10, y: 29 });
