import { CarType, Engine, Transmission } from "./components";

export interface Builder {
  reset(): void;
  setCarType(type: CarType): void;
  setSeats(seats: number): void;
  setEngine(engine: Engine): void;
  setTransmission(transmission: Transmission): void;
  setTripComputer(enabled: boolean): void;
  setGPS(enabled: boolean): void;
}
