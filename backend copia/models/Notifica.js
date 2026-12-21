const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Notifica = sequelize.define(
  'Notifica',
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
    tableName: 'notifiche',
    freezeTableName: true,
  }
);

module.exports = Notifica;
