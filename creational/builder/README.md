# Builder

**Builder** is a creational design pattern that lets you construct complex objects step by step. It allows you to produce different types and representations of an object using the same construction process.

## Structure

- **Builder:** Declares the common construction steps.
- **ConcreteBuilder:** Implements the construction steps and provides a specific product.
- **Product:** Represents the object being constructed.
- **Director:** Defines the order in which construction steps are executed.
- **Client:** Associates a builder with the director and retrieves the final product.

## Implementation

This example demonstrates the Builder pattern using a car and its manual.

The construction process is shared, but the final products are different:

- `CarBuilder` creates a `Car` object.
- `CarManualBuilder` creates a `Manual` object.

Both builders implement the same `Builder` interface, allowing the `Director` to construct either product without knowing its concrete type.

## Project Structure

```text
builder/
├── interfaces.ts
├── components.ts
├── car.ts
├── manual.ts
├── car-builder.ts
├── car-manual-builder.ts
├── director.ts
├── index.ts
└── README.md
```

## How to Run

Run the following command from the project root:

```bash
npx tsx creational/builder/index.ts
```

## Example Output

```text
Car built:
SPORTS_CAR

Car manual built:

Type of car: SPORTS_CAR
Count of seats: 2
Engine: volume - 3; mileage - 0
Transmission: SEMI_AUTOMATIC
Trip Computer: Functional
GPS Navigator: Functional
```

## Advantages

- You can construct objects step by step.
- You can reuse the same construction process to create different representations.
- You can isolate complex construction code from the business logic.
- You have more control over the construction process.

## Disadvantages

- The overall code may become more complex because of additional classes.
- The pattern requires creating separate concrete builders for different product representations.

## Status

**Completed**