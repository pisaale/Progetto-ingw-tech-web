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
import type ProgressoObiettivo from './ProgressoObiettivo';
import type Utente from './Utente';

export type TipoProva = 'TESTO' | 'IMMAGINE';
export type StatoVerificaProva = 'IN_ATTESA' | 'APPROVATA' | 'RIFIUTATA';

export class Prova extends Model<
  InferAttributes<Prova>,
  InferCreationAttributes<Prova>
> {
  declare id: CreationOptional<number>;
  declare progressoId: ForeignKey<number>;
  declare caricataDaUtenteId: ForeignKey<number>;
  declare tipo: TipoProva;
  declare descrizione: string | null;
  declare fileUrl: string | null;
  declare statoVerifica: CreationOptional<StatoVerificaProva>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare progresso?: NonAttribute<ProgressoObiettivo>;
  declare caricataDaUtente?: NonAttribute<Utente>;
}

Prova.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    progressoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'progressi_obiettivo',
        key: 'id',
      },
    },
    caricataDaUtenteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    tipo: {
      type: DataTypes.ENUM<TipoProva>('TESTO', 'IMMAGINE'),
      allowNull: false,
    },
    descrizione: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    fileUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    statoVerifica: {
      type: DataTypes.ENUM<StatoVerificaProva>(
        'IN_ATTESA',
        'APPROVATA',
        'RIFIUTATA'
      ),
      allowNull: false,
      defaultValue: 'IN_ATTESA',
    },
  },
  {
    sequelize,
    modelName: 'Prova',
    tableName: 'prove',
    freezeTableName: true,
  }
);

export default Prova;
