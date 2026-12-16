interface Factory {
  createA(): ProductA;
  createB(): ProductB;
}

interface ProductA {
  usefulA(): string;
}

interface ProductB {
  usefulB(): string;
  anotherUsefulB(collaborator: ProductA): string;
}

// Products

class ConcreteProductA1 implements ProductA {
  usefulA(): string {
    return "The result of Product A1.";
  }
}

class ConcreteProductA2 implements ProductA {
  usefulA(): string {
    return "The result of Product A2.";
  }
}

class ConcreteProductB1 implements ProductB {
  usefulB(): string {
    return "The result of Product B1.";
  }

  anotherUsefulB(collaborator: ProductA): string {
    const result = collaborator.usefulA();
    return `The result of B1 collaborating with (${result})`;
  }
}

class ConcreteProductB2 implements ProductB {
  usefulB(): string {
    return "The result of Product B2.";
  }

  anotherUsefulB(collaborator: ProductA): string {
    const result = collaborator.usefulA();
    return `The result of B2 collaborating with (${result})`;
  }
}

// Factories

class ConcreteFactory1 implements Factory {
  createA(): ProductA {
    return new ConcreteProductA1();
  }

  createB(): ProductB {
    return new ConcreteProductB1();
  }
}

class ConcreteFactory2 implements Factory {
  createA(): ProductA {
    return new ConcreteProductA2();
  }

  createB(): ProductB {
    return new ConcreteProductB2();
  }
}

function clientCode(factory: Factory) {
  const productA = factory.createA();
  const productB = factory.createB();

  console.log(productB.usefulB());
  console.log(productB.anotherUsefulB(productA));
}

console.log("Client: Testing factory 1...");
clientCode(new ConcreteFactory1());

console.log("");

console.log("Client: Testing factory 2...");
clientCode(new ConcreteFactory2());
