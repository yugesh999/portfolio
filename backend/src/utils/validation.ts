import { AppError } from "../middleware/error.middleware.js";

export const validateRequiredString = (
  value: unknown,
  fieldName: string
): string => {
  if (typeof value !== "string" || !value.trim()) {
    throw new AppError(`${fieldName} is required`, 400);
  }

  return value.trim();
};

export const validateOptionalString = (
  value: unknown,
  fieldName: string
): string | null | undefined => {
  if (
    value !== undefined &&
    value !== null &&
    typeof value !== "string"
  ) {
    throw new AppError(`${fieldName} must be a string or null`, 400);
  }

  return typeof value === "string" ? value.trim() : value;
};



export const validatePositiveInteger = (
  value: unknown,
  fieldName: string
): number => {
  if (typeof value !== "string" || !value.trim()) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }

  const number = Number(value);

  if (!Number.isInteger(number) || number <= 0) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }

  return number;
};

