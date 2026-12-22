class RoundPeg {
  constructor(private radius: number) {}

  public getRadius(): number {
    return this.radius;
  }
}

class RoundHole {
  constructor(private radius: number) {}
  public getRadius(): number {
    return this.radius;
  }

  public fits(peg: RoundPeg): boolean {
    return this.radius >= peg.getRadius();
  }
}

class SquarePeg {
  constructor(private width: number) {}

  public getWidth(): number {
    return this.width;
  }
}

class SquarePegAdapter extends RoundPeg {
  constructor(private peg: SquarePeg) {
    super((peg.getWidth() * Math.sqrt(2)) / 2);
  }

  public getRadius(): number {
    return super.getRadius();
  }
}

function clientCode(): void {
  const hole = new RoundHole(5);

  const roundPeg = new RoundPeg(5);
  console.log("Round peg fits:", hole.fits(roundPeg));

  const smallSquarePeg = new SquarePeg(5);
  const largeSquarePeg = new SquarePeg(10);

  const smallAdapter = new SquarePegAdapter(smallSquarePeg);
  const largeAdapter = new SquarePegAdapter(largeSquarePeg);

  console.log("Small square peg fits:", hole.fits(smallAdapter));
  console.log("Large square peg fits:", hole.fits(largeAdapter));
}

clientCode();
