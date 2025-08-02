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

  isAlive(): boolean {
    return this.health > 0;
  }
}
