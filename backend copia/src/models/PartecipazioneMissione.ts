import {
  CreationOptional,
  DataTypes,
  ForeignKey,
  InferAttributes,
  InferCreationAttributes,
  Model,
  NonAttribute,
} from 'sequelize';
import sequelize from '../db';
import type Missione from './Missione';
import type Utente from './Utente';
import type Squadra from './Squadra';
import type ProgressoObiettivo from './ProgressoObiettivo';

export type StatoPartecipazione =
  | 'IN_CORSO'
  | 'COMPLETATA'
  | 'ABBANDONATA'
  | 'SCADUTA';

export class PartecipazioneMissione extends Model<
  InferAttributes<PartecipazioneMissione>,
  InferCreationAttributes<PartecipazioneMissione>
> {
  declare id: CreationOptional<number>;
  declare missioneId: ForeignKey<number>;
  declare utenteId: ForeignKey<number | null>;
  declare squadraId: ForeignKey<number | null>;
  declare stato: CreationOptional<StatoPartecipazione>;
  declare iniziataIl: CreationOptional<Date>;
  declare scadeIl: Date | null;
  declare completataIl: Date | null;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare missione?: NonAttribute<Missione>;
  declare utente?: NonAttribute<Utente | null>;
  declare squadra?: NonAttribute<Squadra | null>;
  declare progressi?: NonAttribute<ProgressoObiettivo[]>;
}

PartecipazioneMissione.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    missioneId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'missioni',
        key: 'id',
      },
    },
    utenteId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    squadraId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'squadre',
        key: 'id',
      },
    },
    stato: {
      type: DataTypes.ENUM<StatoPartecipazione>(
        'IN_CORSO',
        'COMPLETATA',
        'ABBANDONATA',
        'SCADUTA'
      ),
      allowNull: false,
      defaultValue: 'IN_CORSO',
    },
    iniziataIl: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    scadeIl: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completataIl: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PartecipazioneMissione',
    tableName: 'partecipazioni_missione',
    freezeTableName: true,
  }
);

export default PartecipazioneMissione;
