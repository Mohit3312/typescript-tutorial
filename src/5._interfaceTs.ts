type ChaiOrder = {
  type: string;
  sugar: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {
  console.log(order);
}

function serveChai(order: ChaiOrder) {
  console.log(order);
}

// ----------------------------

type TeaRecipe = {
  water: number;
  milk: number;
};

class MasalaChai implements TeaRecipe {
  water = 100;
  milk = 50;
}

// ---- Below mentioned code gives error-----

// type CupSize = "small" | "large";

// class Chai implements CupSize

// --------------------------------------------

interface SpecialTeaRecipe {
  water: number;
  milk: number;
}

class SpecialMasalaChai implements SpecialTeaRecipe {
  water = 100;
  milk = 50;
}

interface SpecialCupSize {
  size: "small" | "large";
}

class SpecialChai implements SpecialCupSize {
  size: "small" | "large" = "small";
}

// -----Below mentioned code gives error---------

// type Response = { ok: true } | { ok: false };
// class MyRes implements Response {
//   ok: boolean = true;
// }

// ----------------------------

// Union / Literal Types

type TeaType = "masala" | "ginger" | "lemon";

function orderChai(t: TeaType) {
  console.log(t);
}

// ---------------------------

// Intersection

type BaseChai = { teaLeaves: number };
type Extra = { masala: number };

type BestMasalaChai = BaseChai & Extra;

const cup: BestMasalaChai = {
  teaLeaves: 2,
  masala: 1,
};

// -----------------------

// Optional Value

type User = {
  username: string;
  bio?: string;
};

const u1: User = {
  username: "Hitesh",
};

const u2: User = {
  username: "Hitesh",
  bio: "hitesh.ai",
};

// -------------------

// Read Only Value

type Config = {
  readonly appName: string;
  version: number;
};

const cfg: Config = {
  appName: "Masterji",
  version: 1,
};

// cfg.appName = "ChaiCode";
