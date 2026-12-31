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

export type StatoInvitoSquadra = 'IN_ATTESA' | 'ACCETTATO' | 'RIFIUTATO';

export class InvitoSquadra extends Model<
  InferAttributes<InvitoSquadra>,
  InferCreationAttributes<InvitoSquadra>
> {
  declare id: CreationOptional<number>;
  declare squadraId: ForeignKey<number>;
  declare mittenteId: ForeignKey<number>;
  declare destinatarioId: ForeignKey<number>;
  declare stato: CreationOptional<StatoInvitoSquadra>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare squadra?: NonAttribute<Squadra>;
  declare mittente?: NonAttribute<Utente>;
  declare destinatario?: NonAttribute<Utente>;
}

InvitoSquadra.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    squadraId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'squadre',
        key: 'id',
      },
    },
    mittenteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    destinatarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    stato: {
      type: DataTypes.ENUM<StatoInvitoSquadra>(
        'IN_ATTESA',
        'ACCETTATO',
        'RIFIUTATO'
      ),
      allowNull: false,
      defaultValue: 'IN_ATTESA',
    },
  },
  {
    sequelize,
    modelName: 'InvitoSquadra',
    tableName: 'inviti_squadra',
    freezeTableName: true,
  }
);

export default InvitoSquadra;
