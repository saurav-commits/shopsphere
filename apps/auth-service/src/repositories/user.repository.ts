import { UserModel } from "../models/user.model.js";
import type { RegisterDto } from "../types/auth.js";

export class UserRepository {
  async findByEmail(email: string) {
    return UserModel.findOne({ email });
  }

  async create(data: RegisterDto) {
    return UserModel.create(data);
  }
}