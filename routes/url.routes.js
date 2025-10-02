import express from 'express';
import { shortenPostRequestBodySchema } from '../validation/request.validation.js';
import db from '../db/index.js';
import { urlTable } from '../models/index.js';
import { nanoid } from 'nanoid';
import { id } from 'zod/locales';
import { ensureAuthenticated } from '../middleware/auth.middleware.js';
import { generateUrlForUser } from '../services/user.service.js';

const router = express.Router();

    router.post('./shorten', ensureAuthenticated, async (req, res) => {
        const userId = req.user?.id;
        
        const validationresult =  await shortenPostRequestBodySchema.parse(req.body);

            if(validationresult.error) {
                return res.status(400).json({ error: validationresult.error.message }); 

            }

            const { url, code } = validationresult.data;

            const shortCode = code ?? nanoid(8);
            // Check if the generated shortCode already exists
            // If it does, generate a new one (this is a simple approach; in a real-world scenario, you might want to implement a more robust collision handling mechanism)
          const result = await generateUrlForUser(req.user.id, shortCode, url);
    });
export default router;