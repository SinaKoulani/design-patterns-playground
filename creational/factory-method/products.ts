import { Transport } from "./interfaces";

export class Truck implements Transport {
  deliver(): void {
    console.log("delivering cargo by land using a truck.");
  }
}

export class Ship implements Transport {
  deliver(): void {
    console.log("delivering cargo by sea using a ship.");
  }
}
