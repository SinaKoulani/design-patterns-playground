# Factory Method

**Category:** Creational Design Pattern

**Status:** Completed

## Intent

Factory Method is a creational design pattern that provides an interface for creating objects in a superclass, while allowing subclasses to alter the type of objects that will be created.

## Problem

Imagine building a logistics application that initially supports transportation by trucks.

Later, the application needs to support sea transportation using ships.

If the application is tightly coupled to the Truck class, adding new transportation types requires changing existing code and can introduce complex conditional statements.

## Solution

Factory Method suggests replacing direct object construction calls with calls to a special factory method.

Subclasses override this method to determine which concrete product should be created.

All products must follow a common interface.

## Main Components

- **Product:** Defines the common interface for all products.
- **Concrete Products:** Implement the Product interface.
- **Creator:** Declares the factory method and contains business logic that uses the products.
- **Concrete Creators:** Override the factory method to return specific product types.

## Implementation

This project implements the logistics example using TypeScript.

### Product

- `Transport`

### Concrete Products

- `Truck`
- `Ship`

### Creator

- `Logistics`

### Concrete Creators

- `RoadLogistics`
- `SeaLogistics`

## Example Usage

```ts
const roadLogistics = new RoadLogistics();
roadLogistics.planDelivery();

const seaLogistics = new SeaLogistics();
seaLogistics.planDelivery();
```

### Expected Output

```text
Delivering cargo by land using a truck.
Delivering cargo by sea using a ship.
```

## Advantages

- Reduces coupling between creators and concrete products.
- Follows the Single Responsibility Principle.
- Follows the Open/Closed Principle.
- Makes adding new product types easier.

## Disadvantages

- Introduces additional subclasses.
- Can make the code more complicated.
- May be unnecessary for simple applications.

## Applicability

Use Factory Method when:

- The exact product type is not known beforehand.
- Product creation should be separated from business logic.
- You want to provide extension points for subclasses.
- You need a regular method capable of creating or reusing existing objects.

## Relations with Other Patterns

- **Abstract Factory:** Often uses Factory Methods internally.
- **Builder:** Focuses on constructing complex objects step by step.
- **Prototype:** Creates objects by cloning existing instances.
- **Template Method:** Factory Method can be one step in a Template Method.
- **Iterator:** Factory Method can create compatible iterators for collections.

## Source

- [Refactoring.Guru — Factory Method](https://refactoring.guru/design-patterns/factory-method)
- [Refactoring.Guru — TypeScript Example](https://refactoring.guru/design-patterns/factory-method/typescript/example)

## Execution

Run the example from the project root:

```bash
npx tsx creational/factory-method/index.ts
```
