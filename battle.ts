import { Player } from "./player.ts";
import { Enemy } from "./enemy.ts";
import { Item, EffectTypes } from "./item.ts";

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
      this.player.useItem(new Item("Health Potion", EffectTypes.Heal));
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
