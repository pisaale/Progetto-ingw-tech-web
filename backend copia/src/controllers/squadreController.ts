import { Response } from 'express';
import { Includeable, Transaction } from 'sequelize';
import { AuthRequest } from '../middleware/authMiddleware';
import {
  InvitoSquadra,
  MembroSquadra,
  Squadra,
  Utente,
  sequelize,
} from '../models';

import { parsePositiveInt } from '../utils/validation';

const SQUADRA_DETAIL_INCLUDE: Includeable[] = [
  {
    model: Utente,
    as: 'creatore',
    attributes: ['id', 'username'],
  },
  {
    model: Utente,
    as: 'membri',
    attributes: ['id', 'username'],
    through: {
      attributes: ['ruolo', 'createdAt'],
    },
  },
];

function isSequelizeErrorNamed(err: unknown, name: string): boolean {
  return err instanceof Error && err.name === name;
}

export const getSquadre = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const soloMie = req.query.mie === 'true';

    if (soloMie) {
      const appartenenze = await MembroSquadra.findAll({
        where: { utenteId: req.user.id },
        attributes: ['squadraId'],
      });
      const squadraIds = appartenenze.map((m) => m.squadraId);

      if (squadraIds.length === 0) {
        res.json([]);
        return;
      }

      const mieSquadre = await Squadra.findAll({
        where: { id: squadraIds },
        include: SQUADRA_DETAIL_INCLUDE,
        order: [['createdAt', 'DESC']],
      });
      res.json(mieSquadre);
      return;
    }

    const squadre = await Squadra.findAll({
      include: SQUADRA_DETAIL_INCLUDE,
      order: [['createdAt', 'DESC']],
    });
    res.json(squadre);
  } catch {
    res.status(500).json({ error: 'Errore durante il recupero delle squadre' });
  }
};

export const getSquadraById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const squadraId = parsePositiveInt(req.params.id);
    if (squadraId === null) {
      res.status(400).json({ error: 'ID squadra non valido' });
      return;
    }

    const squadra = await Squadra.findByPk(squadraId, {
      include: SQUADRA_DETAIL_INCLUDE,
    });
    if (!squadra) {
      res.status(404).json({ error: 'Squadra non trovata' });
      return;
    }

    res.json(squadra);
  } catch {
    res.status(500).json({ error: 'Errore durante il recupero della squadra' });
  }
};

export const createSquadra = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const utenteId = req.user.id;
    const { nome } = (req.body ?? {}) as { nome?: unknown };

    if (typeof nome !== 'string' || nome.trim().length === 0) {
      res.status(400).json({ error: 'Il nome della squadra è obbligatorio' });
      return;
    }

    const nomeTrimmed = nome.trim();
    if (nomeTrimmed.length > 255) {
      res
        .status(400)
        .json({ error: 'Il nome della squadra non può superare i 255 caratteri' });
      return;
    }

    const utenteEsistente = await Utente.findByPk(utenteId, {
      attributes: ['id'],
    });
    if (!utenteEsistente) {
      res.status(404).json({ error: 'Utente non trovato' });
      return;
    }

    const nuovaSquadra = await sequelize.transaction(
      async (transaction: Transaction): Promise<Squadra> => {
        const squadraCreata = await Squadra.create(
          {
            nome: nomeTrimmed,
            creataDaId: utenteId,
          },
          { transaction }
        );

        await MembroSquadra.create(
          {
            squadraId: squadraCreata.id,
            utenteId,
            ruolo: 'ADMIN',
          },
          { transaction }
        );

        return squadraCreata;
      }
    );

    const squadraCompleta = await Squadra.findByPk(nuovaSquadra.id, {
      include: SQUADRA_DETAIL_INCLUDE,
    });

    res.status(201).json(squadraCompleta ?? nuovaSquadra);
  } catch (err: unknown) {
    if (isSequelizeErrorNamed(err, 'SequelizeUniqueConstraintError')) {
      res.status(409).json({ error: 'Esiste già una squadra con questo nome' });
      return;
    }
    res.status(500).json({ error: 'Errore durante la creazione della squadra' });
  }
};

export const deleteSquadra = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const squadraId = parsePositiveInt(req.params.id);
    if (squadraId === null) {
      res.status(400).json({ error: 'ID squadra non valido' });
      return;
    }

    const squadra = await Squadra.findByPk(squadraId);
    if (!squadra) {
      res.status(404).json({ error: 'Squadra non trovata' });
      return;
    }

    const membership = await MembroSquadra.findOne({
      where: { squadraId, utenteId: req.user.id },
    });

    const isCreator = squadra.creataDaId === req.user.id;
    const isSquadAdmin = membership?.ruolo === 'ADMIN';
    const isGlobalAdmin = req.user.ruolo === 'ADMIN';

    if (!isCreator && !isSquadAdmin && !isGlobalAdmin) {
      res
        .status(403)
        .json({ error: 'Non hai i permessi per eliminare questa squadra' });
      return;
    }

    await sequelize.transaction(
      async (transaction: Transaction): Promise<void> => {
        await MembroSquadra.destroy({ where: { squadraId }, transaction });
        await InvitoSquadra.destroy({ where: { squadraId }, transaction });
        await squadra.destroy({ transaction });
      }
    );

    res.json({ message: 'Squadra eliminata con successo' });
  } catch {
    res
      .status(500)
      .json({ error: "Errore durante l'eliminazione della squadra" });
  }
};
