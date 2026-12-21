const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const MembroSquadra = sequelize.define(
  'MembroSquadra',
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
      type: DataTypes.ENUM('ADMIN', 'MEMBRO'),
      allowNull: false,
      defaultValue: 'MEMBRO',
    },
  },
  {
    tableName: 'membri_squadra',
    freezeTableName: true,
  }
);

module.exports = MembroSquadra;
