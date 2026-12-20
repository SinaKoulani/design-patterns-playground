import { CarType, Engine, Transmission } from "./components";
import { Builder } from "./interfaces";

/**
 * the director duty in builder method actually is build step
 * by step and you can say when build what
 * and ths class does that
 */
export class Director {
  public constructSportsCar(builder: Builder): void {
    builder.reset();
    builder.setCarType(CarType.SPORTS_CAR);
    builder.setSeats(2);
    builder.setEngine(new Engine(3.0, 0));
    builder.setTransmission(Transmission.SEMI_AUTOMATIC);
    builder.setTripComputer(true);
    builder.setGPS(true);
  }

  public constructSUV(builder: Builder): void {
    builder.reset();
    builder.setCarType(CarType.SUV);
    builder.setSeats(4);
    builder.setEngine(new Engine(2.5, 0));
    builder.setTransmission(Transmission.MANUAL);
    builder.setTripComputer(true);
    builder.setGPS(true);
  }
}
