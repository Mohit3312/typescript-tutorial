function makeChai(type: string, cups: number) {
  console.log(`Making ${cups} cups of ${type}`);
}

makeChai("Masala", 2);

// -------------------------------

function getChaiPrice(): number {
  return 25;
}

// function makeOrder(order: string): string {
//   if (!order) return null;
//   return order;
// }

// -----------------------------

function logChai(): void {
  console.log("Chai is ready");
}

// --------------------------

// Optional Parameter - There are 2 ways.
// It should always be written in end of list of parameters

// 1st way
function orderChai(type?: string) {}

// 2nd way
function order2Chai(type: string = "Masala") {}

// ------------------------------

// We can skip to define the return type of function but we should always mention the function's return type.

function getSum(a: number, b: number) {
  return a + b;
}

// ---------------------------

function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "large";
}): number {
  return 4;
}
