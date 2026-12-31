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
import type MembroSquadra from './MembroSquadra';
import type InvitoSquadra from './InvitoSquadra';
import type PartecipazioneMissione from './PartecipazioneMissione';

export class Squadra extends Model<
  InferAttributes<Squadra>,
  InferCreationAttributes<Squadra>
> {
  declare id: CreationOptional<number>;
  declare nome: string;
  declare creataDaId: ForeignKey<number>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare creatore?: NonAttribute<Utente>;
  declare membri?: NonAttribute<Utente[]>;
  declare membriSquadra?: NonAttribute<MembroSquadra[]>;
  declare inviti?: NonAttribute<InvitoSquadra[]>;
  declare partecipazioni?: NonAttribute<PartecipazioneMissione[]>;
}

Squadra.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    creataDaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    modelName: 'Squadra',
    tableName: 'squadre',
    freezeTableName: true,
  }
);

export default Squadra;
