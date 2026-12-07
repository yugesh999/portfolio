
import "dotenv/config";
import bcrypt from "bcryptjs";
import db from "../src/config/database.js";

const createAdmin = async () => {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long.");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await db.query(
        `INSERT INTO admins (email, password_hash)
     VALUES ($1, $2)
     RETURNING id, email, created_at`,
        [normalizedEmail, passwordHash]
    );

    console.log("Admin created successfully:", result.rows[0]);
};

createAdmin()
    .catch((error) => {
        console.error("Failed to create admin:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await db.end();
    });
