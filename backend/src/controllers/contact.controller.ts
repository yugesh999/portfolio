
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

  // email pattern checking
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw new AppError("Invalid email format", 400);
  }

  // subject optional and must be string
  const validatedSubject = validateOptionalString(subject, "Subject");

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
