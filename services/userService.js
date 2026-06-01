import { userRepository } from "../repositories/userRepository.js";

class UserService {
  getUsers() {
    return userRepository.getAll();
  }

  getUserById(id) {
    return userRepository.getOne({ id }) || null;
  }

  search(search) {
    return userRepository.getOne(search) || null;
  }

  createUser(data) {
    if (userRepository.getOne({ email: data.email })) {
      throw new Error("User with this email already exists");
    }
    if (userRepository.getOne({ phone: data.phone })) {
      throw new Error("User with this phone already exists");
    }
    return userRepository.create(data);
  }

  updateUser(id, data) {
    if (!userRepository.getOne({ id })) {
      return null;
    }
    if (data.email) {
      const existing = userRepository.getOne({ email: data.email });
      if (existing && existing.id !== id) {
        throw new Error("User with this email already exists");
      }
    }
    if (data.phone) {
      const existing = userRepository.getOne({ phone: data.phone });
      if (existing && existing.id !== id) {
        throw new Error("User with this phone already exists");
      }
    }
    userRepository.update(id, data);
    return userRepository.getOne({ id });
  }

  deleteUser(id) {
    const user = userRepository.getOne({ id });
    if (!user) {
      return null;
    }
    userRepository.delete(id);
    return user;
  }
}

const userService = new UserService();

export { userService };
