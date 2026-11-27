// Creates (or updates) the dashboard owner account in the Neon database.
//
//   node --env-file=.env.local scripts/create-owner.mjs
//
// It asks for your name, email and a password, hashes the password with bcrypt and saves only the
// hash. Run it again with the same email to change the password. Needs POSTGRES_URL in .env.local.
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import bcrypt from 'bcryptjs';
import { sql } from '@vercel/postgres';

const rl = createInterface({ input: stdin, output: stdout });

/** Reads a line without echoing it, so the password doesn't appear on screen. */
async function askHidden(question) {
  const write = rl._writeToOutput;
  rl._writeToOutput = (text) => {
    if (text.includes(question)) write.call(rl, text);
  };
  const answer = await rl.question(question);
  rl._writeToOutput = write;
  stdout.write('\n');
  return answer;
}

const name = (await rl.question('Your name: ')).trim();
const email = (await rl.question('Email you will sign in with: ')).trim().toLowerCase();
const password = await askHidden('Password (at least 8 characters): ');
const repeat = await askHidden('Repeat the password: ');
rl.close();

if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Enter a name and a valid email address.');
  process.exit(1);
}
if (password.length < 8) {
  console.error('The password must be at least 8 characters.');
  process.exit(1);
}
if (password !== repeat) {
  console.error('The passwords do not match.');
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 12);

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;

await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name}, ${email}, ${passwordHash})
  ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash`;

console.log(`Saved. You can now sign in at /login as ${email}.`);
process.exit(0);
