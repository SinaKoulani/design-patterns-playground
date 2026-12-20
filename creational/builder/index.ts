import { Director } from "./director";
import { CarBuilder } from "./car-builder";
import { CarManualBuilder } from "./car-manual-builder";

const director = new Director();

const carBuilder = new CarBuilder();

director.constructSportsCar(carBuilder);

const car = carBuilder.getProduct();

console.log("Car built:");
console.log(car.getCarType());

const manualBuilder = new CarManualBuilder();

director.constructSportsCar(manualBuilder);

const manual = manualBuilder.getProduct();

console.log("\nCar manual built:");
console.log(manual.print());
