# Adapter

## Intent

Adapter is a structural design pattern that allows objects with incompatible interfaces to collaborate.

## Problem

Sometimes, you want to use an existing class, but its interface is incompatible with the rest of your code.

For example, a class may provide data through one interface, while another class expects a completely different interface.

Changing the existing class may not be possible, especially when working with third-party libraries.

## Solution

Adapter solves this problem by introducing a wrapper that converts the interface of one object into an interface expected by another object.

The Adapter receives requests through the expected interface, translates them, and forwards them to the wrapped object.

In this example, `SquarePegAdapter` makes a square peg compatible with a round hole by converting its width into an equivalent radius.

## Structure

- **Client:** Contains the business logic that interacts with objects through the expected interface.
- **Client Interface:** Defines the interface expected by the client.
- **Service:** An existing class with an incompatible interface.
- **Adapter:** Implements the expected interface and translates requests to the Service.
- **Client Code:** Uses the Adapter without depending directly on the incompatible Service.

## Pseudocode

The example uses square pegs and round holes.

- `RoundHole` checks whether a round peg fits inside it.
- `RoundPeg` provides a `getRadius()` method.
- `SquarePeg` provides a `getWidth()` method.
- `SquarePegAdapter` converts a square peg's width into an equivalent radius.

The conversion formula is:

```text
radius = width * Math.sqrt(2) / 2
```

This allows a square peg to be checked by a round hole without modifying either the `RoundHole` or `SquarePeg` classes.

## Applicability

Use the Adapter pattern when:

- You want to use an existing class, but its interface is incompatible with your code.
- You want to reuse several existing classes with different interfaces through a common interface.

## How to Implement

1. Identify the classes with incompatible interfaces.
2. Define the client interface that describes the operations expected by the client.
3. Create an Adapter class that implements the client interface.
4. Add a field to the Adapter to store a reference to the existing service object.
5. Implement the client interface methods by translating requests and forwarding them to the service.
6. Modify the client code to communicate with the service only through the Adapter.

## Pros and Cons

### Pros

- **Single Responsibility Principle:** Separates interface conversion from the main business logic.
- **Open/Closed Principle:** Allows new Adapters to be introduced without modifying existing client code.

### Cons

- Increases the overall complexity of the code by introducing additional interfaces and classes.
- Sometimes it may be simpler to modify the service class directly, if possible.

## Relations with Other Patterns

- **Bridge:** Both patterns have similar structures, but Bridge is designed from the beginning to separate abstraction from implementation, while Adapter makes existing interfaces compatible.
- **Decorator:** Both use composition, but Decorator extends an object's behavior without changing its interface, while Adapter changes the interface.
- **Proxy:** Both have similar structures, but Proxy preserves the service's interface, while Adapter provides a different interface.
- **Facade:** Both simplify interactions with systems, but Facade provides a simpler interface to a subsystem, while Adapter makes an existing interface compatible with another one.
- **Strategy:** Adapter can be used to make an existing algorithm compatible with the interface expected by a Strategy.

---

## Implementation

**Language:** TypeScript

**Files:**
- `index.ts`

**Run:**

```bash
npx tsx structural/adapter/index.ts
```

**Expected Output:**

```text
Round peg fits: true
Small square peg fits: true
Large square peg fits: false
```