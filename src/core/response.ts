export interface SuccessResponse<T = any> {
  success: true;
  message: string;
  data: T | null;
  meta?: any;
}

export const buildSuccessResponse = <T>(
  data: T | null = null,
  message: string = "Success",
  meta: any = null
): SuccessResponse<T> => {
  return {
    success: true,
    message,
    data,
    ...(meta && { meta }),
  };
};
