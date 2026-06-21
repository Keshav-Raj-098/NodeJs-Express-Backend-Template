
import { BaseError } from "./base.error";
import { ErrorCodes } from "./error-codes";

export class BadRequestError extends BaseError {
  constructor(message = "Bad Request") {
    super(message,ErrorCodes.VALIDATION_ERROR,400);
  }
}

export class UnauthorizedError extends BaseError {
  constructor(message = "Unauthorized") {
    super(message,ErrorCodes.UNAUTHORIZED, 401);
  }
}

export class ForbiddenError extends BaseError {
  constructor(message = "Forbidden") {
    super(message, ErrorCodes.FORBIDDEN,403);
  }
}

export class NotFoundError extends BaseError {
  constructor(message = "Resource not found") {
    super(message, ErrorCodes.NOT_FOUND,404);
  }
}

export class ConflictError extends BaseError {
  constructor(message = "Conflict") {
    super(message, ErrorCodes.CONFILCT,409);
  }
}

export class InternalServerError extends BaseError {
  constructor(message = "Internal Server Error") {
    super(message, ErrorCodes.INTERNAL_SERVER_ERROR,500, false);
  }
}