import { Orc, Dragon, Goblin } from "./enemy_types";
import { Enemy } from "./enemy.ts";
import { Player } from "./player.ts";
import { Battle } from "./battle.ts";

// class Battle {}

let player: Player = new Player("Taha", 100, 20, 2);
let enemy: Enemy = new Orc();

let battle: Battle = new Battle(player, enemy);
battle.start();
