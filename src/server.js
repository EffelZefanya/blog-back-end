import express from 'express';
import postRoutes from './routes/postRouter.js'
import errorHandler from './middleware/errorHandler.js';
import seq from './config/db.js';
import cors from 'cors';

const app = express();
const PORT = 3000;
const corsOptions = {
  origin: 'http://localhost:3001',
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: 'Content-Type,Authorization',
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/posts', postRoutes);
app.use(errorHandler);

app.get('/', (req, res) => console.log('Blog API is running'));

(async () => {
    try{
        await seq.authenticate();
        console.log('Connection to database is established');

        await seq.sync();
        console.log('Models synced with database');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }catch(error){
        console.error('Database connection error:', error);
    }
})();