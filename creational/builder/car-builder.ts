import { Car } from "./car";
import { CarType, Engine, Transmission } from "./components";
import { Builder } from "./interfaces";

/**
 * this is the main car builder
 * it build an object named car
 */
export class CarBuilder implements Builder {
  private car!: Car;
  constructor() {
    this.reset();
  }

  public reset(): void {
    this.car = new Car();
  }

  public setCarType(type: CarType): void {
    this.car.type = type;
  }

  public setSeats(seats: number): void {
    this.car.seats = seats;
  }
  public setEngine(engine: Engine): void {
    this.car.engine = engine;
  }

  public setTransmission(transmission: Transmission): void {
    this.car.transmission = transmission;
  }

  public setTripComputer(enabled: boolean): void {
    this.car.tripComputer = enabled;
  }

  public setGPS(enabled: boolean): void {
    this.car.gps = enabled;
  }

  public getProduct(): Car {
    const product = this.car;
    this.reset();
    return product;
  }
}
