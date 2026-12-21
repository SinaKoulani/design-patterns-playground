class Database {
  private static instance: Database | null = null;

  private constructor() {
    console.log("Database connection initialized.");
  }

  public static getInstance(): Database {
    if (Database.instance === null) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  public query(sql: string): void {
    console.log(`Executing query: ${sql}`);
  }
}

class Application {
  public main(): void {
    const foo = Database.getInstance();
    foo.query("SELECT * FROM users");

    const bar = Database.getInstance();
    bar.query("SELECT * FROM products");

    if (foo === bar) {
      console.log("Singleton works: both variables contain the same instance.");
    } else {
      console.log("Singleton failed: variables contain different instances.");
    }
  }
}

const app = new Application();
app.main();
