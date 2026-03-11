import express from 'express';
import cors from 'cors';
import incidentRoutes from './routes/incident.routes';
import { errorMiddleware } from './middlewares/error.middleware';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

app.use(express.json());

app.use('/api', incidentRoutes);

app.use(errorMiddleware);

export default app;