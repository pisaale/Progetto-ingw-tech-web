const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Squadra = sequelize.define(
  'Squadra',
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
    tableName: 'squadre',
    freezeTableName: true,
  }
);

module.exports = Squadra;
