import { CarType, Engine, Transmission } from "./components";

/**
 * this is car object
 */
export class Car {
  public type!: CarType;
  public seats!: number;
  public engine!: Engine;
  public transmission!: Transmission;
  public tripComputer!: boolean;
  public gps!: boolean;

  public getCarType(): CarType {
    return this.type;
  }
}
