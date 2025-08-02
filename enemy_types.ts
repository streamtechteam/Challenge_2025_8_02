import { Enemy } from "./enemy.ts";

export class Goblin extends Enemy {
  constructor() {
    super("Goblin", 50, 15);
  }
}

export class Dragon extends Enemy {
  constructor() {
    super("Dragon", 200, 50);
  }
}

export class Orc extends Enemy {
  constructor() {
    super("Orc", 130, 30);
  }
}
