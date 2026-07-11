import bcrypt from "bcrypt";
import { UserRepository } from "../repositories/user.repository.js";
import type { RegisterDto } from "../types/auth.js";
import { ConflictError } from "../errors/ConflictError.js";
import { hashPassword } from "../utils/password.js";
import { comparePassword } from "../utils/password.js";

import { generateAccessToken, generateRefreshToken } from "../utils/jwt.js";

import { UnauthorizedError } from "../errors/UnauthorizedError.js";

import { LoginDto } from "../types/auth.js";
import { RefreshTokenRepository } from "../repositories/refresh-token.repository.js";
import { sha256 } from "../utils/hash.js";

export class AuthService {
    private readonly repository = new UserRepository();
    private readonly userRepository = new UserRepository();
    private readonly refreshTokenRepository = new RefreshTokenRepository();


    async register(data: RegisterDto) {
        const existingUser = await this.repository.findByEmail(data.email);

        if (existingUser) {
            throw new ConflictError("Email already exists");
        }

        const hashedPassword = await hashPassword(data.password);

        const user = await this.repository.create({
            ...data,
            password: hashedPassword,
        });

        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
        };
    }

    async login(data: LoginDto) {
        const user = await this.repository.findByEmail(data.email);

        if (!user) {
            throw new UnauthorizedError();
        }

        const validPassword = await comparePassword(
            data.password,
            user.password
        );

        if (!validPassword) {
            throw new UnauthorizedError();
        }

        const payload = {
            userId: user.id,
            role: user.role,
        };

        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        const tokenHash = sha256(refreshToken);

        const expiresAt = new Date(Date.now() + 7*24*60*60*1000); // Default to 7 days if not set

        await this.refreshTokenRepository.create({
            userId: user.id,
            tokenHash,
            expiresAt: expiresAt,
        });

        return {
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
            accessToken,
            refreshToken,
        };
    }

    async me(userId: string) {
        const user = await this.repository.findById(userId);

        if (!user) {
            throw new UnauthorizedError("User not found");
        }

        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
        };
    }
}