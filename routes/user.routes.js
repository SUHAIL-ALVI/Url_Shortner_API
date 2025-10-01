import express from 'express';
import { userTable } from '../models/index.js'
import { createNewUser } from '../services/user.createnewUser.js';
import { hashPasswordWithSalt } from '../utils/hash.js'
import { signupPostrequestBodySchema, loginPostrequestBodySchema } from '../validation/request.validation.js';
import { getUserByEmail } from '../services/user.service.js'

import 'dotenv/config';
import { eq } from 'drizzle-orm';
import { createUserToken } from '../utils/token.js';


const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    // Validate request body
    const validationResult = signupPostrequestBodySchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({ errors: validationResult.error.errors });
    }

    const { firstname, lastname, email, password } = validationResult.data;

    // Check if user already exists
    const existingUser = await getUserByEmail(email)

   
    if (existingUser) {
      return res.status(400).json({ error: `User with email ${email} already exists` });
    }
 
    //hash password
   const { salt, password: hashedPassword } = hashPasswordWithSalt(password)
   console.log('Password hashed successfully');

    // Insert new user into DB
    const newUser = await createNewUser({ firstname, lastname, email, password: hashedPassword, salt });
    return res.status(201).json({ message: 'User created successfully', user: newUser });


  } catch (err) {

    return res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.post('/login', async (req, res) => {
  try {
    // Validate request body
    const validationResult = await loginPostrequestBodySchema.safeParseAsync(req.body);

    if (!validationResult.success) {
      return res.status(400).json({ errors: validationResult.error.errors });
    }

    const { email, password } = validationResult.data;

    // Check if user exists
    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(400).json({ error: `User with email ${email} does not exist` });
    }

    // Hash password using the stored salt
    const { salt, password: hashedPassword } = hashPasswordWithSalt(password, user.salt);

    // Compare passwords
    if (user.password !== hashedPassword) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    // Generate JWT
   
    const token = await createUserToken({ id: user.id })
    return res.json({ token });

  } catch (err) {
    return res.status(500).json({ error: err.message, stack: err.stack });
  }
});


export default router;











{/**
  router.post('/signup', async(req, res) => {
    const validationresult = await signupPostrequestBodySchema.parse(req.body);

    if(!validationresult.success) {
        return res.status(400).json({ error: validationresult.error.format() });
    }

    const {firstname,lastname,email,password} = validationresult.data;

    const [existingUser] = await db.select().from(userTable).where(eq(userTable.email, email));
      if(existingUser) {
        return res.status(400).json({ error: `User with this email ${email} already exists` });
      }

      //making salt and hash
      const salt = randomBytes(256).toString('hex');
      const hashedPassword = createHmac('shad256', salt).update(password).digest('hex');

      //inserting user into db
      const user = await db.insert(userTable).values({
        email,
        firstname,
        lastname,
        password: hashedPassword,
        salt
      })
 })
  */}