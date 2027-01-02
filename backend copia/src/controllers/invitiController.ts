import { Response } from 'express';
import { Includeable, Transaction } from 'sequelize';
import { AuthRequest } from '../middleware/authMiddleware';
import {
  InvitoSquadra,
  MembroSquadra,
  Squadra,
  StatoInvitoSquadra,
  Utente,
  sequelize,
} from '../models';

import { parsePositiveInt } from '../utils/validation';

const INVITO_DETAIL_INCLUDE: Includeable[] = [
  {
    model: Squadra,
    as: 'squadra',
    attributes: ['id', 'nome', 'creataDaId'],
  },
  {
    model: Utente,
    as: 'mittente',
    attributes: ['id', 'username'],
  },
  {
    model: Utente,
    as: 'destinatario',
    attributes: ['id', 'username'],
  },
];

const STATI_INVITO_VALIDI: readonly StatoInvitoSquadra[] = [
  'IN_ATTESA',
  'ACCETTATO',
  'RIFIUTATO',
];

type RispostaInvitoResult =
  | { ok: true; invitoId: number }
  | { ok: false; status: number; error: string };

export const createInvito = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const mittenteId = req.user.id;
    const { squadraId, destinatarioId } = (req.body ?? {}) as {
      squadraId?: unknown;
      destinatarioId?: unknown;
    };

    const parsedSquadraId = parsePositiveInt(squadraId);
    const parsedDestinatarioId = parsePositiveInt(destinatarioId);

    if (parsedSquadraId === null || parsedDestinatarioId === null) {
      res
        .status(400)
        .json({ error: 'squadraId e destinatarioId validi sono obbligatori' });
      return;
    }

    if (parsedDestinatarioId === mittenteId) {
      res.status(400).json({ error: 'Non puoi invitare te stesso' });
      return;
    }

    const squadra = await Squadra.findByPk(parsedSquadraId);
    if (!squadra) {
      res.status(404).json({ error: 'Squadra non trovata' });
      return;
    }

    const requesterMembership = await MembroSquadra.findOne({
      where: { squadraId: parsedSquadraId, utenteId: mittenteId },
    });

    const canInvite =
      squadra.creataDaId === mittenteId ||
      requesterMembership?.ruolo === 'ADMIN';

    if (!canInvite) {
      res.status(403).json({
        error: 'Non hai i permessi per invitare utenti in questa squadra',
      });
      return;
    }

    const destinatario = await Utente.findByPk(parsedDestinatarioId, {
      attributes: ['id', 'username'],
    });
    if (!destinatario) {
      res.status(404).json({ error: 'Utente destinatario non trovato' });
      return;
    }

    const alreadyMember = await MembroSquadra.findOne({
      where: {
        squadraId: parsedSquadraId,
        utenteId: parsedDestinatarioId,
      },
    });
    if (alreadyMember) {
      res
        .status(409)
        .json({ error: "L'utente è già membro della squadra" });
      return;
    }

    const pendingInvite = await InvitoSquadra.findOne({
      where: {
        squadraId: parsedSquadraId,
        destinatarioId: parsedDestinatarioId,
        stato: 'IN_ATTESA',
      },
    });
    if (pendingInvite) {
      res
        .status(409)
        .json({ error: 'Esiste già un invito in attesa per questo utente' });
      return;
    }

    const nuovoInvito = await InvitoSquadra.create({
      squadraId: parsedSquadraId,
      mittenteId,
      destinatarioId: parsedDestinatarioId,
      stato: 'IN_ATTESA',
    });

    const invitoCompleto = await InvitoSquadra.findByPk(nuovoInvito.id, {
      include: INVITO_DETAIL_INCLUDE,
    });

    res.status(201).json(invitoCompleto ?? nuovoInvito);
  } catch {
    res.status(500).json({ error: "Errore durante la creazione dell'invito" });
  }
};

export const getInvitiRicevuti = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const whereClause: {
      destinatarioId: number;
      stato?: StatoInvitoSquadra;
    } = {
      destinatarioId: req.user.id,
    };

    if (req.query.stato !== undefined) {
      if (
        typeof req.query.stato !== 'string' ||
        !STATI_INVITO_VALIDI.includes(req.query.stato as StatoInvitoSquadra)
      ) {
        res.status(400).json({ error: 'Filtro stato non valido' });
        return;
      }
      whereClause.stato = req.query.stato as StatoInvitoSquadra;
    }

    const inviti = await InvitoSquadra.findAll({
      where: whereClause,
      include: INVITO_DETAIL_INCLUDE,
      order: [['createdAt', 'DESC']],
    });

    res.json(inviti);
  } catch {
    res.status(500).json({ error: 'Errore durante il recupero degli inviti' });
  }
};

export const rispondiInvito = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Utente non autenticato' });
      return;
    }

    const utenteId = req.user.id;
    const invitoId = parsePositiveInt(req.params.id);
    if (invitoId === null) {
      res.status(400).json({ error: 'ID invito non valido' });
      return;
    }

    const { stato } = (req.body ?? {}) as { stato?: unknown };
    if (stato !== 'ACCETTATO' && stato !== 'RIFIUTATO') {
      res.status(400).json({
        error: "Lo stato deve essere 'ACCETTATO' oppure 'RIFIUTATO'",
      });
      return;
    }

    const result = await sequelize.transaction(
      async (transaction: Transaction): Promise<RispostaInvitoResult> => {
        const invito = await InvitoSquadra.findByPk(invitoId, {
          transaction,
          lock: transaction.LOCK.UPDATE,
        });

        if (!invito) {
          return { ok: false, status: 404, error: 'Invito non trovato' };
        }

        if (invito.destinatarioId !== utenteId) {
          return {
            ok: false,
            status: 403,
            error: 'Non sei autorizzato a rispondere a questo invito',
          };
        }

        if (invito.stato !== 'IN_ATTESA') {
          return {
            ok: false,
            status: 409,
            error: 'Questo invito è già stato gestito',
          };
        }

        invito.stato = stato;
        await invito.save({ transaction });

        if (stato === 'ACCETTATO') {
          await MembroSquadra.findOrCreate({
            where: {
              squadraId: invito.squadraId,
              utenteId,
            },
            defaults: {
              squadraId: invito.squadraId,
              utenteId,
              ruolo: 'MEMBRO',
            },
            transaction,
          });
        }

        return { ok: true, invitoId: invito.id };
      }
    );

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const invitoAggiornato = await InvitoSquadra.findByPk(result.invitoId, {
      include: INVITO_DETAIL_INCLUDE,
    });

    res.json(invitoAggiornato);
  } catch {
    res
      .status(500)
      .json({ error: "Errore durante l'aggiornamento dell'invito" });
  }
};
