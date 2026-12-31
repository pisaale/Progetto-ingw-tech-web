import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  NonAttribute,
} from 'sequelize';
import sequelize from '../db';
import type Missione from './Missione';
import type Notifica from './Notifica';
import type Squadra from './Squadra';
import type MembroSquadra from './MembroSquadra';
import type InvitoSquadra from './InvitoSquadra';
import type PartecipazioneMissione from './PartecipazioneMissione';
import type ProgressoObiettivo from './ProgressoObiettivo';
import type Prova from './Prova';

export type RuoloUtente = 'UTENTE' | 'ADMIN';

export class Utente extends Model<
  InferAttributes<Utente>,
  InferCreationAttributes<Utente>
> {
  declare id: CreationOptional<number>;
  declare username: string;
  declare email: string;
  declare passwordHash: string;
  declare ruolo: CreationOptional<RuoloUtente>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare missioniCreate?: NonAttribute<Missione[]>;
  declare notifiche?: NonAttribute<Notifica[]>;
  declare squadreCreate?: NonAttribute<Squadra[]>;
  declare squadre?: NonAttribute<Squadra[]>;
  declare appartenenzeSquadra?: NonAttribute<MembroSquadra[]>;
  declare invitiInviati?: NonAttribute<InvitoSquadra[]>;
  declare invitiRicevuti?: NonAttribute<InvitoSquadra[]>;
  declare partecipazioni?: NonAttribute<PartecipazioneMissione[]>;
  declare obiettiviCompletati?: NonAttribute<ProgressoObiettivo[]>;
  declare proveCaricate?: NonAttribute<Prova[]>;
}

Utente.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ruolo: {
      type: DataTypes.ENUM<RuoloUtente>('UTENTE', 'ADMIN'),
      allowNull: false,
      defaultValue: 'UTENTE',
    },
  },
  {
    sequelize,
    modelName: 'Utente',
    tableName: 'utenti',
    freezeTableName: true,
  }
);

export default Utente;
