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
import type Squadra from './Squadra';
import type Utente from './Utente';

export type RuoloMembroSquadra = 'ADMIN' | 'MEMBRO';

export class MembroSquadra extends Model<
  InferAttributes<MembroSquadra>,
  InferCreationAttributes<MembroSquadra>
> {
  declare squadraId: ForeignKey<number>;
  declare utenteId: ForeignKey<number>;
  declare ruolo: CreationOptional<RuoloMembroSquadra>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare squadra?: NonAttribute<Squadra>;
  declare utente?: NonAttribute<Utente>;
}

MembroSquadra.init(
  {
    squadraId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      references: {
        model: 'squadre',
        key: 'id',
      },
    },
    utenteId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    ruolo: {
      type: DataTypes.ENUM<RuoloMembroSquadra>('ADMIN', 'MEMBRO'),
      allowNull: false,
      defaultValue: 'MEMBRO',
    },
  },
  {
    sequelize,
    modelName: 'MembroSquadra',
    tableName: 'membri_squadra',
    freezeTableName: true,
  }
);

export default MembroSquadra;
