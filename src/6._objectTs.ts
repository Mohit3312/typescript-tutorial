const chai = {
  name: "Masala Chai",
  price: 20,
  isHot: true,
};

// Object's properties types are inferred automatically like below.

// We use semicolon (;) to separate the properties whenever it is inferred.

// {
//   name: string;
//   price: number;
//   isHot: boolean;
// }

// ------------------------

// Declaring Object Types

let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "Ginger Tea",
  price: 25,
  isHot: true,
};

// --------------------

// Object Type Alias

type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};

const adrakChai: Tea = {
  name: "Adrak Chai",
  price: 25,
  ingredients: ["ginger", "tea leaves"],
};

// ------------------------

// Duck Typing

type Cup = {
  size: string;
};

let smallCup: Cup = {
  size: "200ml",
};

let bigCup = {
  size: "500ml",
  material: "steel",
};

smallCup = bigCup;

// ---------------------------

// Structural Typing

type Brew = {
  brewTime: number;
};

const coffee = {
  brewTime: 5,
  beans: "Arabica",
};

const chaiBrew: Brew = coffee;

// ----------------------------------

// Use it checking

type User = {
  username: string;
  password: string;
};

const u: User = {
  username: "Developer",
  password: "123", // Comment this line to get error
};

// -------------------------------

// Split out data types

type Item = {
  name: string;
  quantity: number;
};

type Address = {
  street: string;
  pin: number;
};

type Order = {
  id: string;
  items: Item[];
  address: Address;
};

// -----------------------------------

// Partial Data Type

type Chai = {
  name: string;
  price: number;
  isHot: boolean;
};

const updateChai = (updates: Partial<Chai>) => {
  console.log("Updating chai with", updates);
};

updateChai({ price: 25 });
updateChai({ isHot: false });
updateChai({}); // Issue is we can pass empty object also in this case.

// -------------------------------------

// Required Data Type

type ChaiOrder = {
  name?: string;
  quantity?: number;
};

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(order);
};

placeOrder({
  name: "Masala Chai",
  quantity: 2,
});

// ---------------------------------

// Pick Data Type

type SpecialChai = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type BasicChaiInfo = Pick<SpecialChai, "name" | "price">;

const chaiInfo: BasicChaiInfo = {
  name: "Lemon Tea",
  price: 30,
};

// ----------------------------------

// Omit Data Type

type ChaiNew = {
  name: string;
  price: number;
  isHot: boolean;
  secretIngredients: string;
};

type PublicChai = Omit<Chai, "secretIngredients">;

const pubTea: PublicChai = {
  name: "Adrak Chai",
  price: 25,
  isHot: true,
};
