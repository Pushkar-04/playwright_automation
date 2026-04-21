import { createDecipheriv, randomBytes } from 'crypto';

// Key and IV should be 32 and 16 bytes for aes-256-cbc
const ENCRYPTION_KEY = process.env.HRM_ENCRYPT_KEY || '12345678901234567890123456789012'; // 32 chars
const IV = process.env.HRM_ENCRYPT_IV || '1234567890123456'; // 16 chars

export function decrypt(text: string): string {
  const decipher = createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), Buffer.from(IV));
  let decrypted = decipher.update(text, 'base64', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
