import sequelize from '../db';

import Utente from './Utente';
import Missione from './Missione';
import ObiettivoMissione from './ObiettivoMissione';
import Notifica from './Notifica';
import Squadra from './Squadra';
import MembroSquadra from './MembroSquadra';
import InvitoSquadra from './InvitoSquadra';
import PartecipazioneMissione from './PartecipazioneMissione';
import ProgressoObiettivo from './ProgressoObiettivo';
import Prova from './Prova';

// Utente -> Missione (autore)
Utente.hasMany(Missione, { foreignKey: 'autoreId', as: 'missioniCreate' });
Missione.belongsTo(Utente, { foreignKey: 'autoreId', as: 'autore' });

// Missione -> ObiettivoMissione
Missione.hasMany(ObiettivoMissione, {
  foreignKey: 'missioneId',
  as: 'obiettivi',
  onDelete: 'CASCADE',
});
ObiettivoMissione.belongsTo(Missione, { foreignKey: 'missioneId', as: 'missione' });

// Utente -> Notifica
Utente.hasMany(Notifica, {
  foreignKey: 'utenteId',
  as: 'notifiche',
  onDelete: 'CASCADE',
});
Notifica.belongsTo(Utente, { foreignKey: 'utenteId', as: 'utente' });

// Utente -> Squadra (creatore)
Utente.hasMany(Squadra, { foreignKey: 'creataDaId', as: 'squadreCreate' });
Squadra.belongsTo(Utente, { foreignKey: 'creataDaId', as: 'creatore' });

// Squadra <-> Utente via MembroSquadra
Squadra.belongsToMany(Utente, {
  through: MembroSquadra,
  foreignKey: 'squadraId',
  otherKey: 'utenteId',
  as: 'membri',
});
Utente.belongsToMany(Squadra, {
  through: MembroSquadra,
  foreignKey: 'utenteId',
  otherKey: 'squadraId',
  as: 'squadre',
});

Squadra.hasMany(MembroSquadra, {
  foreignKey: 'squadraId',
  as: 'membriSquadra',
  onDelete: 'CASCADE',
});
MembroSquadra.belongsTo(Squadra, { foreignKey: 'squadraId', as: 'squadra' });

Utente.hasMany(MembroSquadra, {
  foreignKey: 'utenteId',
  as: 'appartenenzeSquadra',
  onDelete: 'CASCADE',
});
MembroSquadra.belongsTo(Utente, { foreignKey: 'utenteId', as: 'utente' });

// InvitoSquadra associations
Squadra.hasMany(InvitoSquadra, {
  foreignKey: 'squadraId',
  as: 'inviti',
  onDelete: 'CASCADE',
});
InvitoSquadra.belongsTo(Squadra, { foreignKey: 'squadraId', as: 'squadra' });

Utente.hasMany(InvitoSquadra, { foreignKey: 'mittenteId', as: 'invitiInviati' });
InvitoSquadra.belongsTo(Utente, { foreignKey: 'mittenteId', as: 'mittente' });

Utente.hasMany(InvitoSquadra, { foreignKey: 'destinatarioId', as: 'invitiRicevuti' });
InvitoSquadra.belongsTo(Utente, { foreignKey: 'destinatarioId', as: 'destinatario' });

// PartecipazioneMissione associations
Missione.hasMany(PartecipazioneMissione, {
  foreignKey: 'missioneId',
  as: 'partecipazioni',
  onDelete: 'CASCADE',
});
PartecipazioneMissione.belongsTo(Missione, { foreignKey: 'missioneId', as: 'missione' });

Utente.hasMany(PartecipazioneMissione, { foreignKey: 'utenteId', as: 'partecipazioni' });
PartecipazioneMissione.belongsTo(Utente, { foreignKey: 'utenteId', as: 'utente' });

Squadra.hasMany(PartecipazioneMissione, { foreignKey: 'squadraId', as: 'partecipazioni' });
PartecipazioneMissione.belongsTo(Squadra, { foreignKey: 'squadraId', as: 'squadra' });

// ProgressoObiettivo associations
PartecipazioneMissione.hasMany(ProgressoObiettivo, {
  foreignKey: 'partecipazioneId',
  as: 'progressi',
  onDelete: 'CASCADE',
});
ProgressoObiettivo.belongsTo(PartecipazioneMissione, {
  foreignKey: 'partecipazioneId',
  as: 'partecipazione',
});

ObiettivoMissione.hasMany(ProgressoObiettivo, {
  foreignKey: 'obiettivoId',
  as: 'progressi',
  onDelete: 'CASCADE',
});
ProgressoObiettivo.belongsTo(ObiettivoMissione, {
  foreignKey: 'obiettivoId',
  as: 'obiettivo',
});

Utente.hasMany(ProgressoObiettivo, {
  foreignKey: 'completatoDaUtenteId',
  as: 'obiettiviCompletati',
});
ProgressoObiettivo.belongsTo(Utente, {
  foreignKey: 'completatoDaUtenteId',
  as: 'completatoDaUtente',
});

// Prova associations
ProgressoObiettivo.hasMany(Prova, {
  foreignKey: 'progressoId',
  as: 'prove',
  onDelete: 'CASCADE',
});
Prova.belongsTo(ProgressoObiettivo, { foreignKey: 'progressoId', as: 'progresso' });

Utente.hasMany(Prova, { foreignKey: 'caricataDaUtenteId', as: 'proveCaricate' });
Prova.belongsTo(Utente, { foreignKey: 'caricataDaUtenteId', as: 'caricataDaUtente' });

export {
  sequelize,
  Utente,
  Missione,
  ObiettivoMissione,
  Notifica,
  Squadra,
  MembroSquadra,
  InvitoSquadra,
  PartecipazioneMissione,
  ProgressoObiettivo,
  Prova,
};

export type { RuoloUtente } from './Utente';
export type {
  TipoMissione,
  ModalitaMissione,
  StatoMissione,
} from './Missione';
export type { RuoloMembroSquadra } from './MembroSquadra';
export type { StatoInvitoSquadra } from './InvitoSquadra';
export type { StatoPartecipazione } from './PartecipazioneMissione';
export type { TipoProva, StatoVerificaProva } from './Prova';

export default {
  sequelize,
  Utente,
  Missione,
  ObiettivoMissione,
  Notifica,
  Squadra,
  MembroSquadra,
  InvitoSquadra,
  PartecipazioneMissione,
  ProgressoObiettivo,
  Prova,
};
