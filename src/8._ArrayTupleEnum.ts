const chaiFlavours: string[] = ["Masala", "Adrak"];
const chaiPrice: number[] = [10, 20];

// ---------------------------

// It is another way of defining array.

const rating: Array<number> = [4.5, 5.0];

// ------------------------------

// Array of Objects

type Chai = {
  name: string;
  price: number;
};

const menu: Chai[] = [
  {
    name: "Masala",
    price: 15,
  },
  {
    name: "Adrak",
    price: 25,
  },
];

// --------------------------

// Read Only Array

const cities: readonly string[] = ["Delhi", "Jaipur"];
// cities.push("Pune");

// --------------------------

// Multi-Dimensional Array

const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

// --------------------------

// Tuples

let chaiTupple: [string, number];
chaiTupple = ["Masala", 20];
// chaiTupple = [20, "Masala"]

let userInfo: [string, number, boolean?];
userInfo = ["Mohit", 100];
userInfo = ["Mohit", 100, true];

// ---------------------------

// Read Only Tuple

const location: readonly [number, number] = [28.66, 32.22];

// ---------------------------

// Named Tuple

const chaiItems: [name: string, price: number] = ["Masala", 25];

// ----------------------------

// We can push data in tuple.

let t: [string, number] = ["chai", 10];
t.push("extra");

// -------------------------------

// Enum

enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}

const size = CupSize.LARGE;

// --------------------------

// Auto-increment values in Enum

enum Status {
  PENDING = 100,
  SERVED, // 101
  CANCELLED, // 102
}

console.log(Status.CANCELLED);

// ---------------------------

enum ChaiType {
  MASALA = "masala",
  GINGER = "ginger",
}

function makeChai(type: ChaiType) {
  console.log(`Making: ${type}`);
}

makeChai(ChaiType.GINGER);
// makeChai("masala") // Not Allowed

// -----------------------------

// Heterogenous Values

// We should avoid keeping different types of values in Enum.

enum RandomEnum {
  ID = 1,
  NAME = "chai",
}

// -----------------------------

// Constant Enum

// We don't use constant enum generally.

const enum Sugar {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}

const s = Sugar.HIGH;
