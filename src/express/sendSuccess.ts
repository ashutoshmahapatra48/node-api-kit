import { Response } from "express";
import { buildSuccessResponse } from "../core/response.js";

interface SendSuccessOptions {
  message?: string;
  statusCode?: number;
  meta?: any;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  { message = "Success", statusCode = 200, meta = null }: SendSuccessOptions = {}
) => {
  return res.status(statusCode).json(buildSuccessResponse(data, message, meta));
};
