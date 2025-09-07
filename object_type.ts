type Position = { x: number; y: number; z?: number }; //new type create , cannot be redefined
function displayPosition(pos: Position) {
  //not best practice
  console.log('Position x ', pos.x, 'y', pos.y, 'z', pos.z);
}

displayPosition({ x: 5, y: 10 });
//type cannot extend

interface Point2D {
  x: number;
  y: number;
}

interface Point3D extends Point2D {
  z: number;
}
