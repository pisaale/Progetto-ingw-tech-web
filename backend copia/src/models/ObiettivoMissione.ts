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
import type ProgressoObiettivo from './ProgressoObiettivo';

export class ObiettivoMissione extends Model<
  InferAttributes<ObiettivoMissione>,
  InferCreationAttributes<ObiettivoMissione>
> {
  declare id: CreationOptional<number>;
  declare missioneId: ForeignKey<number>;
  declare titolo: string;
  declare descrizione: string | null;
  declare readonly createdAt?: CreationOptional<Date>;
  declare readonly updatedAt?: CreationOptional<Date>;

  declare missione?: NonAttribute<Missione>;
  declare progressi?: NonAttribute<ProgressoObiettivo[]>;
}

ObiettivoMissione.init(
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
    titolo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descrizione: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'ObiettivoMissione',
    tableName: 'obiettivi_missione',
    freezeTableName: true,
  }
);

export default ObiettivoMissione;
