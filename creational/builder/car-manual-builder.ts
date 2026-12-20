import { Builder } from "./interfaces";
import { Manual } from "./manual";
import { CarType, Engine, Transmission } from "./components";

export class CarManualBuilder implements Builder {
  private manual!: Manual;

  constructor() {
    this.reset();
  }

  public reset(): void {
    this.manual = new Manual();
  }

  public setCarType(type: CarType): void {
    this.manual.type = type;
  }

  public setSeats(seats: number): void {
    this.manual.seats = seats;
  }

  public setEngine(engine: Engine): void {
    this.manual.engine = engine;
  }

  public setTransmission(transmission: Transmission): void {
    this.manual.transmission = transmission;
  }

  public setTripComputer(enabled: boolean): void {
    this.manual.tripComputer = enabled;
  }

  public setGPS(enabled: boolean): void {
    this.manual.gps = enabled;
  }

  public getProduct(): Manual {
    const product = this.manual;
    this.reset();
    return product;
  }
}
