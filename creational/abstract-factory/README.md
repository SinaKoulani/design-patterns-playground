# Abstract Factory

**Category:** Creational Design Pattern

**Status:** In Progress

## Intent

Abstract Factory is a creational design pattern that lets you produce families of related objects without specifying their concrete classes.

## Problem

When an application needs to work with multiple families of related products, creating products directly can lead to incompatible combinations and tight coupling between client code and concrete classes.

For example, different product variants may belong to different families. Products from one family should work correctly together.

## Solution

Abstract Factory provides an interface for creating a family of related products.

Each concrete factory creates products belonging to a specific variant. The client works with products and factories through abstract interfaces rather than concrete implementations.

## Main Components

- **Abstract Factory:** Declares methods for creating abstract products.
- **Concrete Factories:** Implement the creation methods for a specific product family.
- **Abstract Products:** Define interfaces for different product types.
- **Concrete Products:** Implement the abstract product interfaces.
- **Client:** Uses abstract interfaces to work with factories and products.

## Key Concepts

- Product Families
- Product Compatibility
- Abstract Interfaces
- Concrete Implementations
- Loose Coupling
- Dependency Inversion

## Advantages

- Ensures compatibility between products from the same family.
- Reduces coupling between client code and concrete products.
- Separates product creation from business logic.
- Supports adding new product variants without changing existing client code.

## Disadvantages

- Introduces additional interfaces and classes.
- Can increase complexity.
- Adding a new product type requires updating the abstract factory and its concrete implementations.

## Implementation

The TypeScript implementation follows the conceptual example provided by Refactoring.Guru.

## Source

- [Abstract Factory — Main Article](https://refactoring.guru/design-patterns/abstract-factory)
- [Abstract Factory — TypeScript Example](https://refactoring.guru/design-patterns/abstract-factory/typescript/example)

## Execution

From the project root:

```bash
npx tsx creational/abstract-factory/index.ts
```
