const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Missione = sequelize.define(
  'Missione',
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
      type: DataTypes.ENUM('SINGOLA', 'SQUADRA'),
      allowNull: false,
    },
    modalita: {
      type: DataTypes.ENUM('ORDINARIA', 'SEGRETA_A_TEMPO'),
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
      type: DataTypes.ENUM('BOZZA', 'PUBBLICATA'),
      allowNull: false,
      defaultValue: 'BOZZA',
    },
  },
  {
    tableName: 'missioni',
    freezeTableName: true,
  }
);

module.exports = Missione;
