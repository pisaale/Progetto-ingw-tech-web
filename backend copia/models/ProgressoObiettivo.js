const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const ProgressoObiettivo = sequelize.define(
  'ProgressoObiettivo',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    partecipazioneId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'partecipazioni_missione',
        key: 'id',
      },
    },
    obiettivoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'obiettivi_missione',
        key: 'id',
      },
    },
    completatoDaUtenteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'utenti',
        key: 'id',
      },
    },
    completatoIl: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    numeroSequenza: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'progressi_obiettivo',
    freezeTableName: true,
  }
);

module.exports = ProgressoObiettivo;
