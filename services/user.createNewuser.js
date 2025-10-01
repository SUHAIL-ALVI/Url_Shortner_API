import db from '../db/index.js';
import { userTable } from '../models/index.js'
import { eq } from 'drizzle-orm';

// Function to create a new user
export async function createNewUser({ firstname, lastname, email, password, salt }) {
    const [newUser] = await db
      .insert(userTable)
      .values({
        firstname,
        lastname,
        email,
        password,
        salt
      })
      .returning({ id: userTable.id });

      return newUser;
}