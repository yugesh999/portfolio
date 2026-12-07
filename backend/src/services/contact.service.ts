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

export const getContactMessages = async () => {
    const result = await db.query(
        "SELECT * FROM contact_messages ORDER BY created_at DESC"
    );

    return result.rows;
};

export const getContactMessageById = async (id: number) => {
    const result = await db.query(
        "SELECT * FROM contact_messages WHERE id = $1",
        [id]
    );

    return result.rows[0] ?? null;
};

export const deleteContactMessage = async (id: number) => {
    const result = await db.query(
        "DELETE FROM contact_messages WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0] ?? null;
};