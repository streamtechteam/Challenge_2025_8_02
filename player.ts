import { Character } from "./character.ts";
import { Item } from "./item.ts";

export class Player extends Character {
  itemsCount: number;
  constructor(
    name: string,
    health: number,
    attackPower: number,
    itemsCount: number,
  ) {
    super(name, health, attackPower);
    this.itemsCount = itemsCount;
  }
  useItem(item: Item) {
    if (this.itemsCount <= 0) {
      console.log(`${this.name} has no items to use.`);
      return;
    }
    console.log(`${this.name} uses ${item.name}.`);
    item.apply(this);
  }
}
