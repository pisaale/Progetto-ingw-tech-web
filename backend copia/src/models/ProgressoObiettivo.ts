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
import type PartecipazioneMissione from './PartecipazioneMissione';
import type ObiettivoMissione from './ObiettivoMissione';
import type Utente from './Utente';
import type Prova from './Prova';

export class ProgressoObiettivo extends Model<
  InferAttributes<ProgressoObiettivo>,
  InferCreationAttributes<ProgressoObiettivo>
> {
  declare id: CreationOptional<number>;
  declare partecipazioneId: ForeignKey<number>;
  declare obiettivoId: ForeignKey<number>;
  declare completatoDaUtenteId: ForeignKey<number>;
  declare completatoIl: CreationOptional<Date>;
  declare numeroSequenza: number;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare partecipazione?: NonAttribute<PartecipazioneMissione>;
  declare obiettivo?: NonAttribute<ObiettivoMissione>;
  declare completatoDaUtente?: NonAttribute<Utente>;
  declare prove?: NonAttribute<Prova[]>;
}

ProgressoObiettivo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    partecipazioneId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'partecipazioni_missione',
        key: 'id',
      },
    },
    obiettivoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'obiettivi_missione',
        key: 'id',
      },
    },
    completatoDaUtenteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    completatoIl: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    numeroSequenza: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'ProgressoObiettivo',
    tableName: 'progressi_obiettivo',
    freezeTableName: true,
  }
);

export default ProgressoObiettivo;
