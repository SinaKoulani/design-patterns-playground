import { CarType, Engine, Transmission } from "./components";

export class Manual {
  public type!: CarType;
  public seats!: number;
  public engine!: Engine;
  public transmission!: Transmission;
  public tripComputer!: boolean;
  public gps!: boolean;

  public print(): string {
    return `
        Type of car: ${this.type}
        Count of seats: ${this.seats}
        Engine: volume - ${this.engine.volume}; mileage - ${this.engine.mileage}
        Transmission: ${this.transmission}
        Trip Computer: ${this.tripComputer ? "Functional" : "N/A"}
        GPS Navigator: ${this.gps ? "Functional" : "N/A"}
        `;
  }
}
