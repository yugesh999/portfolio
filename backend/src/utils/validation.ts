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

export const validateProjectTitle = (value: unknown): string => {
  const title = validateRequiredString(value, "Title");

  if (title.length < 2 || title.length > 100) {
    throw new AppError("Title must be between 2 and 100 characters", 400);
  }

  if (!/\p{L}/u.test(title)) {
    throw new AppError("Title must contain at least one letter", 400);
  }

  if (!/^[\p{L}\p{M}\p{N}\s.,!?:;'"()&+#\-_/]+$/u.test(title)) {
    throw new AppError("Title contains invalid characters", 400);
  }

  return title;
};

export const validateProjectDescription = (value: unknown): string => {
  const description = validateRequiredString(value, "Description");

  if (description.length > 1000) {
    throw new AppError("Description must be 1000 characters or fewer", 400);
  }

  if (!/\p{L}/u.test(description)) {
    throw new AppError("Description must contain at least one letter", 400);
  }

  return description;
};

export const validateOptionalUrl = (
  value: unknown,
  fieldName: string
): string | null | undefined => {
  const text = validateOptionalString(value, fieldName);

  if (text === undefined) return undefined;
  if (text === null || text === "") return null;

  try {
    const url = new URL(text);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("bad protocol");
    }
  } catch {
    throw new AppError(`${fieldName} must be a valid http or https URL`, 400);
  }

  return text;
};

