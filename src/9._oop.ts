// class Chai {
//   flavour: string;
//   price: number;

//   //   constructor(flavour: string, price: number) {
//   //     this.flavour = flavour;
//   //     this.price = price;
//   //   }

//   constructor(flavour: string) {
//     this.flavour = flavour;
//     console.log(this);
//   }
// }

// const masalaChai = new Chai();
// masalaChai.flavour = "masala";

// ----------------------------------------------

class Chai {
  public flavour: string = "Masala";

  private secretIngredients = "Cardamom";

  reveal() {
    return this.secretIngredients; // ok
  }

  protected shopName = "Chai Corner";
}

const c = new Chai();
c.reveal();

// ---------------------------

class Shop {
  protected shopName = "Chai Corner";
}

class Branch extends Shop {
  getName() {
    return this.shopName; // ok
  }
}

const shopName = new Branch().getName();

// ------------------------------

class Wallet {
  #balance = 100; // we can make private property in this way also.

  getBalance() {
    return this.#balance;
  }
}

const w = new Wallet();
w.getBalance();

// --------------------------------

class Cup {
  readonly capacity: number = 250;

  constructor(capacity: number) {
    this.capacity = capacity;
  }
}

// -------------------------

// Control Gates

class ModernChai {
  private _sugar = 2;

  get sugar() {
    return this._sugar;
  }

  set sugar(value: number) {
    if (value > 5) throw new Error("Too Sweet");
    this._sugar = value;
  }
}

const m = new ModernChai();
m.sugar = 3;

// -----------------------------

class EkChai {
  static shopName = "Chaicode Caffe";

  constructor(public flavour: string) {}
}

console.log(EkChai.shopName);

// -----------------------------

abstract class Drink {
  abstract make(): void;
}

class MyChai extends Drink {
  make(): void {
    console.log("Brewing Chai");
  }
}

// ---------------------------------

// Composition

class Heater {
  heat() {}
}

class ChaiMaker {
  constructor(private heater: Heater) {}

  make() {
    this.heater.heat;
  }
}
