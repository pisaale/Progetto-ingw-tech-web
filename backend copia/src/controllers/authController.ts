import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Utente } from '../models';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_sidequest';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, password } = req.body as {
      username?: string;
      email?: string;
      password?: string;
    };

    if (!username || !email || !password) {
      res.status(400).json({ error: 'Username, email e password sono obbligatori' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuovoUtente = await Utente.create({
      username,
      email,
      passwordHash,
    });

    res.status(201).json({
      id: nuovoUtente.id,
      username: nuovoUtente.username,
      email: nuovoUtente.email,
      ruolo: nuovoUtente.ruolo,
    });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Username o email già in uso' });
      return;
    }
    res.status(500).json({ error: 'Errore durante la registrazione' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      res.status(400).json({ error: 'Email e password sono obbligatorie' });
      return;
    }

    const utente = await Utente.findOne({ where: { email } });
    if (!utente) {
      res.status(401).json({ error: 'Credenziali non valide' });
      return;
    }

    const passwordValida = await bcrypt.compare(password, utente.passwordHash);
    if (!passwordValida) {
      res.status(401).json({ error: 'Credenziali non valide' });
      return;
    }

    const token = jwt.sign(
      { id: utente.id, username: utente.username, ruolo: utente.ruolo },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      token,
      utente: {
        id: utente.id,
        username: utente.username,
        email: utente.email,
        ruolo: utente.ruolo,
      },
    });
  } catch {
    res.status(500).json({ error: 'Errore durante il login' });
  }
};