type Pair<T, U> = [T, U];

type PairStringNumber = Pair<string, number>;

let pairsn: PairStringNumber = ['hello', 3];
console.log(pairsn);

type CustomPair<T, U> = {
  first: T;
  second: U;
};

let pair: CustomPair<String, number> = {
  first: 'hello',
  second: 3,
};

console.log(pair, pair.first, pair.second);
