import { Schema, model } from "mongoose";

const refreshTokenSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },

    expiresAt: {
      type: Date,
      required: true,
      index: {
        expires: 0, // MongoDB TTL index
      },
    },
  },
  {
    timestamps: true,
  }
);

export const RefreshTokenModel = model(
  "RefreshToken",
  refreshTokenSchema
);