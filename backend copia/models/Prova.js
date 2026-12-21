const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Prova = sequelize.define(
  'Prova',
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
      type: DataTypes.ENUM('TESTO', 'IMMAGINE'),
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
      type: DataTypes.ENUM('IN_ATTESA', 'APPROVATA', 'RIFIUTATA'),
      allowNull: false,
      defaultValue: 'IN_ATTESA',
    },
  },
  {
    tableName: 'prove',
    freezeTableName: true,
  }
);

module.exports = Prova;
