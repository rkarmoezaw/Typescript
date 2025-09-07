type Rectangle = {
  width: number;
  height: number;
};

type Circle = {
  radius: number;
};

type Color = {
  color: string;
};

type ColoredRect = Rectangle & Color;
type ColoredCircle = Circle & Color;

let CRect: ColoredRect = {
  width: 200,
  height: 200,
  color: 'red',
};

console.log(CRect);
