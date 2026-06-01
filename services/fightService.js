import { fightRepository } from "../repositories/fightRepository.js";
import { fighterRepository } from "../repositories/fighterRepository.js";

class FightService {
  getFightHistory() {
    return fightRepository.getAll();
  }

  createFight({ fighter1Id, fighter2Id }) {
    if (!fighter1Id || !fighter2Id) {
      throw new Error("fighter1Id and fighter2Id are required");
    }
    if (fighter1Id === fighter2Id) {
      throw new Error("A fighter cannot fight themselves");
    }

    const fighter1 = fighterRepository.getOne({ id: fighter1Id });
    const fighter2 = fighterRepository.getOne({ id: fighter2Id });

    if (!fighter1) throw new Error("Fighter 1 not found");
    if (!fighter2) throw new Error("Fighter 2 not found");

    const { winner, log } = this.#simulate(fighter1, fighter2);

    return fightRepository.create({
      fighter1: fighter1Id,
      fighter2: fighter2Id,
      winner: winner.id,
      log,
    });
  }

  #simulate(fighter1, fighter2) {
    let f1Health = fighter1.health;
    let f2Health = fighter2.health;
    const log = [];

    while (f1Health > 0 && f2Health > 0) {
      const fighter1Shot = Math.max(1, fighter1.power - fighter2.defense);
      f2Health -= fighter1Shot;

      const fighter2Shot =
        f2Health > 0 ? Math.max(1, fighter2.power - fighter1.defense) : 0;
      if (f2Health > 0) {
        f1Health -= fighter2Shot;
      }

      log.push({
        fighter1Shot,
        fighter2Shot,
        fighter1Health: Math.max(0, f1Health),
        fighter2Health: Math.max(0, f2Health),
      });
    }

    return { winner: f1Health > 0 ? fighter1 : fighter2, log };
  }
}

const fightService = new FightService();

export { fightService };
