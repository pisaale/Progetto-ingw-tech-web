const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Utente = sequelize.define(
  'Utente',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ruolo: {
      type: DataTypes.ENUM('UTENTE', 'ADMIN'),
      allowNull: false,
      defaultValue: 'UTENTE',
    },
  },
  {
    tableName: 'utenti',
    freezeTableName: true,
  }
);

module.exports = Utente;
