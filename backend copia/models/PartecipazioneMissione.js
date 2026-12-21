const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const PartecipazioneMissione = sequelize.define(
  'PartecipazioneMissione',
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
    utenteId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    squadraId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'squadre',
        key: 'id',
      },
    },
    stato: {
      type: DataTypes.ENUM('IN_CORSO', 'COMPLETATA', 'ABBANDONATA', 'SCADUTA'),
      allowNull: false,
      defaultValue: 'IN_CORSO',
    },
    iniziataIl: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    scadeIl: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completataIl: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'partecipazioni_missione',
    freezeTableName: true,
  }
);

module.exports = PartecipazioneMissione;
