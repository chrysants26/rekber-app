// Quick test script for login
import { hashPassword, verifyPassword, generateTokenPair } from './src/lib/server/jwt.js';

async function test() {
  console.log('Testing password hashing...');

  const password = 'password123';
  const hash = await hashPassword(password);

  console.log('Password:', password);
  console.log('Hash:', hash);

  const isValid = await verifyPassword(password, hash);
  console.log('Verify result:', isValid);

  const isInvalid = await verifyPassword('wrongpassword', hash);
  console.log('Wrong password result:', isInvalid);
}

test().catch(console.error);
