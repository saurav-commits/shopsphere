import { AppError } from "./AppError.js";

export class UnauthorizedError extends AppError {
  constructor(message = "Invalid email or password") {
    super(401, message);
  }
}