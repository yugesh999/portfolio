
import { Request, Response } from "express";
import {
  createContactMessage,
  getContactMessages,
  getContactMessageById,
  deleteContactMessage
} from "../services/contact.service.js";
import { AppError } from "../middleware/error.middleware.js";

export const addContactMessage = async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  // name and message validation (non-empty and string)
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    throw new AppError("Name and message are required", 400);
  }

  // email nonenpty
  if (
    typeof email !== "string" ||
    !email.trim()
  ) {
    throw new AppError("Email is required", 400);
  }

  // email pattern checking
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const normalizedEmail = email.trim();
  if (
    !emailRegex.test(normalizedEmail)
  ) {
    throw new AppError("Invalid email format", 400);
  }

  // subject optional and must be string
  if (
    (subject !== null && subject !== undefined && typeof subject !== "string")
  ) {
    throw new AppError("Subject must be a string or null", 400);
  }

  const contactMessage = await createContactMessage(
    name,
    normalizedEmail,
    subject,
    message
  );

  return res.status(201).json({
    success: true,
    data: contactMessage,
  });
}

export const getContacts = async (req: Request, res: Response) => {
  const contactMessages = await getContactMessages();

  return res.status(200).json({
    success: true,
    data: contactMessages,
  });
}

export const getContact = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid contact message ID", 400);
  }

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
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid contact message ID", 400);
  }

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
