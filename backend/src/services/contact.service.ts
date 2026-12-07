import db from "../config/database.js";

export const createContactMessage = async (
    name: string,
    email: string,
    subject: string | null,
    message: string
) => {
    const result = await db.query(
        `INSERT INTO contact_messages (name, email, subject, message) 
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [name, email, subject, message]
    );
    return result.rows[0];
};