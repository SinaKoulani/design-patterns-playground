# Prototype

**Prototype** is a creational design pattern that lets you copy existing objects without making your code dependent on their classes.

## Structure

- **Prototype:** Declares the cloning interface.
- **Concrete Prototype:** Implements the cloning method to create copies of itself.
- **Client:** Creates copies of objects through the Prototype interface.

## Implementation

This example demonstrates the Prototype pattern using geometric shapes.

The base `Shape` class defines a common cloning interface. Concrete classes implement their own cloning logic:

- `Circle` clones its radius and inherited properties.
- `Rectangle` clones its width, height, and inherited properties.

The `Application` class demonstrates how different shapes can be cloned without knowing their concrete types.

## Project Structure

```text
prototype/
├── index.ts
└── README.md
```

## How to Run

Run the following command from the project root:

```bash
npx tsx creational/prototype/index.ts
```

## Advantages

- Objects can be cloned without depending on their concrete classes.
- Reduces repetitive initialization code.
- Makes it easier to create complex objects.
- Provides an alternative to subclassing when dealing with predefined object configurations.

## Disadvantages

- Cloning complex objects with circular references can be challenging.

## Status

**Completed**