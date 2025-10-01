import jwt from 'jsonwebtoken';
import { userTokenSchema } from '../validation/token.validation.js';

const JWT_SECRET = process.env.JWT_SECRET;

export async function createUserToken(payload) {
  const validation = await userTokenSchema.parse(payload);
 
  if(validation.error) throw new Error(validation.error.message);

  const payloadValidatedData = validation.data;
  const token = jwt.sign(payloadValidatedData, JWT_SECRET)
  return token;
}

export function validateUserToken(payload) {
    try {
        const payload = jwt.verify(payload, JWT_SECRET);
        return payload;
    } catch (error) {
        return null;
    }
} 
 