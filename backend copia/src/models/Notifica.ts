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

export class Notifica extends Model<
  InferAttributes<Notifica>,
  InferCreationAttributes<Notifica>
> {
  declare id: CreationOptional<number>;
  declare utenteId: ForeignKey<number>;
  declare tipo: string;
  declare messaggio: string;
  declare letta: CreationOptional<boolean>;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare utente?: NonAttribute<Utente>;
}

Notifica.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    utenteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    tipo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    messaggio: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    letta: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: 'Notifica',
    tableName: 'notifiche',
    freezeTableName: true,
  }
);

export default Notifica;
