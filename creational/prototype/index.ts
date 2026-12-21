/**
 * abstract class for shape to clone it on other shapes
 */
abstract class Shape {
  public X!: number;
  public Y!: number;
  public color!: string;

  constructor(source?: Shape) {
    if (source) {
      this.X = source.X;
      this.Y = source.Y;
      this.color = source.color;
    }
  }
  abstract clone(): Shape;
}

class Rectangle extends Shape {
  public width!: number;
  public height!: number;

  constructor(source?: Rectangle) {
    super(source);

    if (source) {
      this.width = source.width;
      this.height = source.height;
    }
  }
  clone(): Shape {
    return new Rectangle(this);
  }
}

class Circle extends Shape {
  public radius!: number;

  constructor(source?: Circle) {
    super(source);

    if (source) {
      this.radius = source.radius;
    }
  }
  clone(): Shape {
    return new Circle(this);
  }
}

class Application {
  private shapes: Shape[] = [];

  constructor() {
    const circle = new Circle();
    circle.X = 10;
    circle.Y = 10;
    circle.radius = 20;
    this.shapes.push(circle);

    const anotherCircle = circle.clone();
    this.shapes.push(anotherCircle);

    const rectangle = new Rectangle();
    rectangle.width = 10;
    rectangle.height = 20;
    this.shapes.push(rectangle);
  }

  businessLogic(): void {
    const shapesCopy: Shape[] = [];

    for (const shape of this.shapes) {
      shapesCopy.push(shape.clone());
    }
    console.log("Original shapes:", this.shapes);
    console.log("Cloned shapes:", shapesCopy);
  }
}

const app = new Application();
app.businessLogic();
