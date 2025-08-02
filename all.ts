import { Player } from "./player.ts";
import { Enemy } from "./enemy.ts";

export class Battle {
  player: Player;
  enemy: Enemy;

  constructor(player: Player, enemy: Enemy) {
    this.player = player;
    this.enemy = enemy;
  }

  start() {
    while (this.player.isAlive() && this.enemy.isAlive()) {
      this.player.attack(this.enemy);
      if (!this.enemy.isAlive()) break;

      this.enemy.attack(this.player);
    }

    if (this.player.isAlive()) {
      console.log(`${this.player.name} wins!`);
    } else {
      console.log(`${this.enemy.name} wins!`);
    }
  }
}
export class Character {
  name: string;
  health: number;
  attackPower: number;
  constructor(
    name: string = "Character",
    health: number = 100,
    attackPower: number = 20,
  ) {
    this.name = name;
    this.health = health;
    this.attackPower = attackPower;
  }

  attack(target: Character) {
    target.takeDamage(this.attackPower);
    console.log(
      `${this.name} attacks ${target.name} for ${this.attackPower} damage.`,
    );
  }

  takeDamage(amount: number) {
    this.health -= amount;
  }

  isAlive() {
    if (this.health <= 0) {
      return false;
    } else {
      return true;
    }
  }
}
import { Character } from "./character.ts";

export class Enemy extends Character {}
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
import { Character } from "./character.ts";

enum EffectTypes {
  Heal,
  BoostAttack,
}

export class Item {
  name: string;
  effectType: EffectTypes;
  constructor(name: string, effectType: EffectTypes) {
    this.name = name;
    this.effectType = effectType;
  }

  apply(target: Character) {
    if (this.effectType === EffectTypes.Heal) {
      target.health += 50;
    } else if (this.effectType === EffectTypes.BoostAttack) {
      target.attackPower *= 1.5;
    }
  }
}
import { Character } from "./character.ts";
import { Item } from "./item.ts";

export class Player extends Character {
  useItem(item: Item) {
    item.apply(this);
  }
}
import { Orc, Dragon, Goblin } from "./enemy_types";
import { Enemy } from "./enemy.ts";
import { Player } from "./player.ts";
import { Battle } from "./battle.ts";

// class Battle {}

let player: Player = new Player("Taha", 100, 20);
let enemy: Enemy = new Goblin();

let battle: Battle = new Battle(player, enemy);
battle.start();
