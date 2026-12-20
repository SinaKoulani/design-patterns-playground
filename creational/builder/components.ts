export enum CarType {
  CITY_CAR = "CITY_CAR",
  SPORTS_CAR = "SPORTS_CAR",
  SUV = "SUV",
}

export class Engine {
  constructor(
    public volume: number,
    public mileage: number,
  ) {}
}

export enum Transmission {
  SINGLE_SPEED = "SINGLE_SPEED",
  MANUAL = "MANUAL",
  AUTOMATIC = "AUTOMATIC",
  SEMI_AUTOMATIC = "SEMI_AUTOMATIC",
}
