const { User } = require("../model");

class UserService {
  static async createUser(payload) {
    return User.create(payload);
  }
}
module.exports = UserService;
