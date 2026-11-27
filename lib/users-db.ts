import 'server-only';
import { sql } from '@vercel/postgres';

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

interface UserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
}

/** The user with this email (case-insensitive), or null. Used only by the sign-in check in auth.ts. */
export async function getUserByEmail(email: string): Promise<User | null> {
  const { rows } = await sql<UserRow>`
    SELECT id, name, email, password_hash FROM users WHERE email = ${email.toLowerCase()} LIMIT 1`;
  const row = rows[0];
  return row ? { id: row.id, name: row.name, email: row.email, passwordHash: row.password_hash } : null;
}
