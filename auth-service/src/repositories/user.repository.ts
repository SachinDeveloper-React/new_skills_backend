import { IUser } from "../dtos/auth.dto";
import { UserModel } from "../models/user.model";

export class UserRepository {
  async create(user: Partial<IUser>) {
    return UserModel.create(user);
  }

  async findByEmail(email: string) {
    return UserModel.findOne({ email }).exec();
  }

  async findById(id: string) {
    return UserModel.findById(id).exec();
  }
}
