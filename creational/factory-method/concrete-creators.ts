import { Logistics } from "./creator";
import { Truck, Ship } from "./products";
import type { Transport } from "./interfaces";

export class RoadLogistics extends Logistics {
  createTransport(): Transport {
    return new Truck();
  }
}

export class SeaLogistics extends Logistics {
  createTransport(): Transport {
    return new Ship();
  }
}
