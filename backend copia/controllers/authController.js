const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Utente } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_sidequest';

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email e password sono obbligatori' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuovoUtente = await Utente.create({
      username,
      email,
      passwordHash
    });

    return res.status(201).json({
      id: nuovoUtente.id,
      username: nuovoUtente.username,
      email: nuovoUtente.email,
      ruolo: nuovoUtente.ruolo
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Username o email già in uso' });
    }
    return res.status(500).json({ error: 'Errore durante la registrazione' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e password sono obbligatorie' });
    }

    const utente = await Utente.findOne({ where: { email } });
    if (!utente) {
      return res.status(401).json({ error: 'Credenziali non valide' });
    }

    const passwordValida = await bcrypt.compare(password, utente.passwordHash);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Credenziali non valide' });
    }

    const token = jwt.sign(
      { id: utente.id, username: utente.username, ruolo: utente.ruolo },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    return res.json({
      token,
      utente: {
        id: utente.id,
        username: utente.username,
        email: utente.email,
        ruolo: utente.ruolo
      }
    });
  } catch (err) {
    return res.status(500).json({ error: 'Errore durante il login' });
  }
};