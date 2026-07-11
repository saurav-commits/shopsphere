import { RefreshTokenModel } from "../models/refresh-token.model.js";

export class RefreshTokenRepository {
  async create(data: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
  }) {
    return RefreshTokenModel.create(data);
  }

  async findByHash(tokenHash: string) {
    return RefreshTokenModel.findOne({ tokenHash });
  }

  async deleteByHash(tokenHash: string) {
    return RefreshTokenModel.deleteOne({ tokenHash });
  }

  async deleteAllForUser(userId: string) {
    return RefreshTokenModel.deleteMany({ userId });
  }
}