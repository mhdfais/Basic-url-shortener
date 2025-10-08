import { customAlphabet } from 'nanoid';

// Generate a short code with custom alphabet (alphanumeric only)
export const generateShortCode = () => {
  const nanoid = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 6);
  return nanoid();
};