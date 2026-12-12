
import { Request, Response } from "express";
import {
  createContactMessage,
  getContactMessages,
  getContactMessageById,
  deleteContactMessage
} from "../services/contact.service.js";
import { AppError } from "../middleware/error.middleware.js";
import {
  validateRequiredString,
  validateOptionalString,
  validatePositiveInteger
} from "../utils/validation.js";

export const addContactMessage = async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  // name, email and message validation
  const validatedName = validateRequiredString(name, "Name");
  const normalizedEmail = validateRequiredString(email, "Email");
  const validatedMessage = validateRequiredString(message, "Message");

  // name validation
  const nameRegex = /^[\p{L}\p{M}]+(?:[ '\u2019.-][\p{L}\p{M}]+)*$/u;

  if (validatedName.length < 2 || !nameRegex.test(validatedName)) {
    throw new AppError("Please enter a valid name", 400);
  }

  if (validatedName.length > 100) {
    throw new AppError("Name must be 100 characters or fewer", 400);
  }

  if (normalizedEmail.length > 254) {
    throw new AppError("Email must be 254 characters or fewer", 400);
  }

  if (validatedMessage.length > 2000) {
    throw new AppError("Message must be 2000 characters or fewer", 400);
  }

  if (!/\p{L}/u.test(validatedMessage)) {
    throw new AppError("Message must contain at least one letter", 400);
  }

  // email pattern checking
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw new AppError("Invalid email format", 400);
  }

  // subject optional and must be string
  const validatedSubject = validateOptionalString(subject, "Subject");

  const subjectRegex = /^[\p{L}\p{M}\p{N}\s.,!?;:'"()\-]*$/u;

  if (
    validatedSubject !== undefined &&
    validatedSubject !== null &&
    (
      validatedSubject.length > 100 ||
      !subjectRegex.test(validatedSubject)
    )
  ) {
    throw new AppError("Please enter a valid subject (maximum 100 characters)", 400);
  }

  const contactMessage = await createContactMessage(
    validatedName,
    normalizedEmail,
    validatedSubject ?? null,
    validatedMessage
  );

  return res.status(201).json({
    success: true,
    data: contactMessage,
  });
};

export const getContacts = async (req: Request, res: Response) => {
  const contactMessages = await getContactMessages();

  return res.status(200).json({
    success: true,
    data: contactMessages,
  });
};

export const getContact = async (req: Request, res: Response) => {
  const id = validatePositiveInteger(req.params.id, "contact message ID");

  const contactMessage = await getContactMessageById(id);

  if (!contactMessage) {
    throw new AppError("Contact message not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: contactMessage,
  });
};

export const removeContact = async (req: Request, res: Response) => {
  const id = validatePositiveInteger(req.params.id, "contact message ID");

  const deletedMessage = await deleteContactMessage(id);

  if (!deletedMessage) {
    throw new AppError("Contact message not found", 404);
  }

  return res.status(200).json({
    success: true,
    message: "Contact message deleted successfully",
    data: deletedMessage,
  });
};
