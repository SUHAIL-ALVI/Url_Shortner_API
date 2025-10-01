import 'dotenv/config';
import express from 'express';
import userRoutes from './routes/user.routes.js';
import { authenticationMiddleware } from './middleware/auth.middleware.js'
import urlRoutes from './routes/url.routes.js';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.get('/', (req, res) => {
    return res.json({ status: "Server is up and running" });
})

app.use(urlRoutes)
app.use('/user', userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}) 

