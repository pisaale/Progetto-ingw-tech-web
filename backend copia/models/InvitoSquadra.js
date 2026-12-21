const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const InvitoSquadra = sequelize.define(
  'InvitoSquadra',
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
      type: DataTypes.ENUM('IN_ATTESA', 'ACCETTATO', 'RIFIUTATO'),
      allowNull: false,
      defaultValue: 'IN_ATTESA',
    },
  },
  {
    tableName: 'inviti_squadra',
    freezeTableName: true,
  }
);

module.exports = InvitoSquadra;
