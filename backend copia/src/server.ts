import path from 'path';
import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import { sequelize } from './models';
import authRoutes from './routes/authRoutes';
import squadreRoutes from './routes/squadreRoutes';
import invitiRoutes from './routes/invitiRoutes';

dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/squadre', squadreRoutes);
app.use('/inviti', invitiRoutes);

/**
 * Verifies the PostgreSQL connection and synchronizes models before starting the Express HTTP server.
 */
async function startServer(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL database successfully.');

    await sequelize.sync({ alter: true });
    console.log('Database models synchronized successfully.');

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Unable to connect to the PostgreSQL database:', message);
    process.exit(1);
  }
}

startServer();