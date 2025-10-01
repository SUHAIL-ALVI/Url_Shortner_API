import express from 'express';
import { shortenPostRequestBodySchema } from '../validation/request.validation.js';
import db from '../db/index.js';
import { urlTable } from '../models/index.js';
import { nanoid } from 'nanoid';
import { id } from 'zod/locales';


const router = express.Router();

    router.post('./shorten', async (req, res) => {
        const userId = req.user?.id;
        if(!userId) {
            return res.status(401)
            .json({ error: 'You must be logged in to access this resource'})
            
        }
        const validationresult =  await shortenPostRequestBodySchema.parse(req.body);

            if(validationresult.error) {
                return res.status(400).json({ error: validationresult.error.message }); 

            }

            const { url, code } = validationresult.data;

            const shortCode = code ?? nanoid(8);

            const [target] = await db.insert(urlTable).values({
                shortCode,
                targetURL: url,
                userId: req.user.id

            }).returning({
                id: urlTable.id,
                shortCode: urlTable.shortCode,
                targetURL: urlTable.targetURL,

            })
            return res.status(201).json({ id: target.id, shortCode: target.shortCode, targetURL: target.targetURL});
    })

export default router;