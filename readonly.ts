type Human = {
  readonly name: string;
  age: number;
  readonly address: Address;
};

let h: Human = {
  name: 'rkar',
  age: 21,
  address: {
    city: 'Mdy',
    township: 'mham',
  },
};

type Address = {
  city: string;
  township: string;
};
// h.name = 'ANYONE';

// h.address.township = {
//   city: 'Mdy',
//   township: 'catz',
// };

h.address.city = 'ygn';
console.log(h.address.city);
