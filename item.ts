import { Character } from "./character.ts";

export enum EffectTypes {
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
