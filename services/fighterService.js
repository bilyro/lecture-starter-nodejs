import { fighterRepository } from "../repositories/fighterRepository.js";

class FighterService {
  getFighters() {
    return fighterRepository.getAll();
  }

  getFighterById(id) {
    return fighterRepository.getOne({ id }) || null;
  }

  createFighter(data) {
    const nameTaken = fighterRepository
      .getAll()
      .find((f) => f.name.toLowerCase() === data.name.toLowerCase());
    if (nameTaken) {
      throw new Error("Fighter with this name already exists");
    }
    return fighterRepository.create(data);
  }

  updateFighter(id, data) {
    if (!fighterRepository.getOne({ id })) {
      return null;
    }
    if (data.name) {
      const nameTaken = fighterRepository
        .getAll()
        .find(
          (f) =>
            f.name.toLowerCase() === data.name.toLowerCase() && f.id !== id
        );
      if (nameTaken) {
        throw new Error("Fighter with this name already exists");
      }
    }
    fighterRepository.update(id, data);
    return fighterRepository.getOne({ id });
  }

  deleteFighter(id) {
    const fighter = fighterRepository.getOne({ id });
    if (!fighter) {
      return null;
    }
    fighterRepository.delete(id);
    return fighter;
  }
}

const fighterService = new FighterService();

export { fighterService };
