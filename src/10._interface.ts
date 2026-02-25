interface Chai {
  flavour: string;
  price: number;
  milk?: boolean; // Optional Property
}

const masala: Chai = {
  flavour: "masala",
  price: 30,
};

// ---------------------

interface Shop {
  readonly id: number;
  name: string;
}

const s: Shop = {
  id: 1,
  name: "Chaicode caffe",
};

s.name = "ChaiCode Caffe";
// s.id = 2;

// -----------------------

interface DiscountCalculator {
  (price: number): number;
}

const apply50: DiscountCalculator = (p) => p * 0.5;

// -------------------------

interface TeaMachine {
  start(price: number): void;
  stop(): void;
}

const machine: TeaMachine = {
  start(price: number) {
    console.log("start", price);
  },
  stop() {
    console.log("stop");
  },
};

// ----------------------------

// Index Signature

interface ChaiRating {
  [flavour: string]: number;
}

const ratings: ChaiRating = {
  masala: 4.5,
  ginger: 4.5,
};

// --------------------------------

// Interface Merging Feature

interface User {
  name: string;
}

interface User {
  age: number;
}

const u: User = {
  name: "Mohit",
  age: 28,
};

// ---------------------------

interface A {
  a: string;
}

interface B {
  b: string;
}

interface C extends A, B {}
