// Union

// let subs: number | string = 10;
let subs: number | string = "1M";

let apiRequestStatus: "pending" | "success" | "error" = "pending";

// apiRequestStatus = "mohit" => Not Allowed as it is not written in annotations.
apiRequestStatus = "success";

let airlineSeat: "aisle" | "window" | "middle" = "aisle";
airlineSeat = "window";

// ------------------------------------------------------------------------------------

// Any

// const orders = ["12", "20", "28", "42"];
// let currentOrder;
// // let currentOrder: any;

// for (let order of orders) {
//   if (order === "28") {
//     currentOrder = order;
//     break;
//   }
// }

// currentOrder = 42;

// console.log(currentOrder);

// ----------------------------------

// const orders = ["12", "20", "28", "42"];
// let currentOrder: string;

// for (let order of orders) {
//   if (order === "28") {
//     currentOrder = order;
//     break;
//   }
// }

// console.log(currentOrder);

// -------------------------------

// const orders = ["12", "20", "28", "42"];
// let currentOrder: string;

// for (let order of orders) {
//   if (order === "28") {
//     currentOrder = order;
//     break;
//   }
//   currentOrder = "11";
// }

// console.log(currentOrder);

// ---------------------------------

const orders = ["12", "20", "28", "42"];
let currentOrder: string | undefined;

for (let order of orders) {
  if (order === "28") {
    currentOrder = order;
    break;
  }
  currentOrder = "11";
}

console.log(currentOrder);
