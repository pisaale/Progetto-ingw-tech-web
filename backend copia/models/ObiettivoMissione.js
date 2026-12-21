const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const ObiettivoMissione = sequelize.define(
  'ObiettivoMissione',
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
    tableName: 'obiettivi_missione',
    freezeTableName: true,
  }
);

module.exports = ObiettivoMissione;
