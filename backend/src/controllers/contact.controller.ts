import { Request, Response } from "express";
import {
  createContactMessage,
  getContactMessages,
  getContactMessageById,
  deleteContactMessage
} from "../services/contact.service.js";

export const addContactMessage = async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  // name and message validation (non-empty and string)
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name and message are required",
    });
  }

  // email nonenpty
  if (
    typeof email !== "string" ||
    !email.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Email is required"
    });
  }

  // email pattern checking
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const normalizedEmail = email.trim();
  if (
    !emailRegex.test(normalizedEmail)
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  // subject optional and must be string
  if (
    (subject !== null && subject !== undefined && typeof subject !== "string")
  ) {
    return res.status(400).json({
      success: false,
      message: "Subject must be a string or null"
    });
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
    return res.status(400).json({
      success: false,
      message: "Invalid contact message ID",
    });
  }

  const contactMessage = await getContactMessageById(id);

  if (!contactMessage) {
    return res.status(404).json({
      success: false,
      message: "Contact message not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: contactMessage,
  });
};

export const removeContact = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid contact message ID",
    });
  }

  const deletedMessage = await deleteContactMessage(id);

  if (!deletedMessage) {
    return res.status(404).json({
      success: false,
      message: "Contact message not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Contact message deleted successfully",
    data: deletedMessage,
  });
};