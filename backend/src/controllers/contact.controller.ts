import { Request, Response } from "express";
import { createContactMessage } from "../services/contact.service.js";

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