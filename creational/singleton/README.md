# Singleton

## Intent

Singleton is a creational design pattern that ensures a class has only one instance and provides a global access point to that instance.

## Problem

Sometimes, it is important to ensure that a class has only one instance. For example, a class responsible for managing a database connection.

Creating multiple instances of such a class may lead to unnecessary resource consumption or unexpected behavior.

## Solution

Singleton solves this problem through two main steps:

1. Make the constructor `private` so that objects cannot be created directly from outside the class.
2. Provide a public `static` method, such as `getInstance()`, that creates and returns the single instance.

## Structure

- **Singleton:** The class that manages its own unique instance.
- **Static Instance:** A variable that stores the single instance of the class.
- **getInstance():** A method that returns the existing instance or creates it if necessary.
- **Client:** The part of the application that accesses the Singleton through `getInstance()`.

## Pseudocode

In this project, the `Database` class is responsible for managing the unique database instance.

The `Application` class accesses the database twice through `getInstance()`. By comparing the two variables, we can verify that both refer to the same instance.

## Applicability

Use Singleton when:

- A class must have exactly one instance, and that instance must be accessible from a global access point.
- You need the class itself to control the creation and access to its unique instance.

## How to Implement

1. Declare a private `static` variable to store the class instance.
2. Make the class constructor `private`.
3. Create a public `static` method to retrieve the instance.
4. Inside this method, check whether an instance has already been created.
5. If no instance exists, create one; otherwise, return the existing instance.

## Pros and Cons

### Pros

- Ensures that a class has only one instance.
- Provides a global access point to that instance.
- The instance is created only when needed (Lazy Initialization).

### Cons

- Violates the Single Responsibility Principle because the class is responsible for both its main logic and managing its own lifecycle.
- Incorrect implementation in multithreaded environments may lead to multiple instances.
- Can make unit testing more difficult.

## Relations with Other Patterns

- **Facade:** Can often be implemented as a Singleton because usually only one Facade object is needed.
- **Flyweight:** May look similar to Singleton, but Flyweight can manage multiple shared objects.
- **Abstract Factory, Builder, and Prototype:** Can be implemented as Singletons because multiple instances of the same factory are often unnecessary.

---

## Implementation

**Language:** TypeScript

**Files:**
- `index.ts`

**Run:**

```bash
npx tsx creational/singleton/index.ts
```