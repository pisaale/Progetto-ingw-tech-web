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
import type Utente from './Utente';
import type ObiettivoMissione from './ObiettivoMissione';
import type PartecipazioneMissione from './PartecipazioneMissione';

export type TipoMissione = 'SINGOLA' | 'SQUADRA';
export type ModalitaMissione = 'ORDINARIA' | 'SEGRETA_A_TEMPO';
export type StatoMissione = 'BOZZA' | 'PUBBLICATA';

export class Missione extends Model<
  InferAttributes<Missione>,
  InferCreationAttributes<Missione>
> {
  declare id: CreationOptional<number>;
  declare autoreId: ForeignKey<number>;
  declare titolo: string;
  declare descrizione: string | null;
  declare categoria: string | null;
  declare nomeLuogo: string | null;
  declare latitudine: number | null;
  declare longitudine: number | null;
  declare tipo: TipoMissione;
  declare modalita: CreationOptional<ModalitaMissione>;
  declare durataMinuti: number | null;
  declare punti: CreationOptional<number>;
  declare stato: CreationOptional<StatoMissione>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare autore?: NonAttribute<Utente>;
  declare obiettivi?: NonAttribute<ObiettivoMissione[]>;
  declare partecipazioni?: NonAttribute<PartecipazioneMissione[]>;
}

Missione.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    autoreId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    titolo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descrizione: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    categoria: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    nomeLuogo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    latitudine: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    longitudine: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    tipo: {
      type: DataTypes.ENUM<TipoMissione>('SINGOLA', 'SQUADRA'),
      allowNull: false,
    },
    modalita: {
      type: DataTypes.ENUM<ModalitaMissione>('ORDINARIA', 'SEGRETA_A_TEMPO'),
      allowNull: false,
      defaultValue: 'ORDINARIA',
    },
    durataMinuti: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    punti: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    stato: {
      type: DataTypes.ENUM<StatoMissione>('BOZZA', 'PUBBLICATA'),
      allowNull: false,
      defaultValue: 'BOZZA',
    },
  },
  {
    sequelize,
    modelName: 'Missione',
    tableName: 'missioni',
    freezeTableName: true,
  }
);

export default Missione;
