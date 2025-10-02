import db from '../db/index.js';
import { userTable, urlTable } from '../models/index.js';
import { eq } from 'drizzle-orm';


export async function getUserByEmail(email) {
    const [existingUser] = await db
          .select({
            id: userTable.id,
            firstname: userTable.firstname,
            lastname: userTable.lastname,
            email: userTable.email,
            salt: userTable.salt,
            password: userTable.password
          })
          .from(userTable)
          .where(eq(userTable.email, email));

          return existingUser;
}

export async function generateUrlForUser(userId, shortCode, url) {
  const [result] = await db.insert(urlTable).values({
    shortCode,
    targetURL: url,
    userId,
  }).returning({
    id: urlTable.id,
    shortCode: urlTable.shortCode,
    targetURL: urlTable.targetURL,
  });

  return result; // just return the DB result
}


