export interface ApiErrorOptions {
  code?: string;
  errors?: any;
  isOperational?: boolean;
}

class ApiError extends Error {
  statusCode: number;
  code: string;
  errors: any;
  isOperational: boolean;

  constructor(
    statusCode = 500,
    message = "Something went wrong",
    {
      code = "INTERNAL_SERVER_ERROR",
      errors = null,
      isOperational = true,
    }: ApiErrorOptions = {}
  ) {
    super(message);

    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.isOperational = isOperational;

    // Ensure message is enumerable (important for JSON responses)
    Object.defineProperty(this, "message", {
      enumerable: true,
      writable: true,
      value: message,
    });

    Error.captureStackTrace(this, this.constructor);

    if (this.errors && typeof this.errors === "object") {
      Object.freeze(this.errors);
    }
  }
}

export { ApiError };
