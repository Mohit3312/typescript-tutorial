function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai...`;
  }
  return `Chai order: ${kind}`;
}

// Truthiness Check
function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return `Serving default masala chai`;
}

// Exhaustive Check
function orderChai(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return "small cutting chai...";
  }
  if (size === "medium" || size === "large") {
    return "make extra chai";
  }
  return `chai order #${size}`;
}

// Type Guard

class KulhadChai {
  serve() {
    return "Serving Kulhad Chai";
  }
}

class Cutting {
  serve() {
    return "Serving cutting Chai";
  }
}

function serve(chai: KulhadChai | Cutting) {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  }
}

// Custom Type

type ChaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is ChaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: ChaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} sugar`;
  }
  return `Serving custom chai: ${item}`;
}

console.log(serveOrder({ type: "Masala", sugar: 2 }));

// -------------------------------

type MasalaChai = { type: "masala"; spiceLevel: number };
type GingerChai = { type: "ginger"; amount: number };
type ElaichiChai = { type: "elaichi"; aroma: number };

type Chai = MasalaChai | GingerChai | ElaichiChai;

function makeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return "Masala Chai";
      break;
    case "ginger":
      return "Ginger Chai";
      break;
    case "elaichi":
      return "Elaichi Chai";
      break;
  }
}

function brew(order: MasalaChai | GingerChai) {
  if ("spiceLevel" in order) {
  }
}

// --------------------------------

function isString(value: unknown): value is string {
  return typeof value === "string";
}

let value: unknown = "Hello";

if (isString(value)) {
  console.log(value.length); // safe
}

// --------------------------------------

// as Keyword (Type Assertion)
// as tells TypeScript: “Treat this value as this type.”
// TypeScript does not check if it is correct.

let greet: unknown = "Hello";

let str = greet as string;
console.log(str.length);

// You are forcing TypeScript to believe value is a string.

// ❌ Dangerous Example

let randomValue: unknown = 100;

let strg = randomValue as string;
console.log(strg.length); // runtime error

// TypeScript allows it, but runtime fails because as does no runtime checking.

// ----------------------------------

// is Keyword (Type Guard)
// is is used when you want to check the type safely.
// It returns a boolean and helps TypeScript narrow the type.

function isStringArray(arr: unknown): arr is string[] {
  return Array.isArray(arr) && arr.every((item) => typeof item === "string");
}

const data: unknown = ["a", "b", "c"];

if (isStringArray(data)) {
  // TypeScript now knows data is string[]
  data.push("d");
}
