const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true });
const express = require('express');
const { sequelize } = require('./models');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

/**
 * Verifies the PostgreSQL connection and synchronizes models before starting the Express HTTP server.
 */
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL database successfully.');

    await sequelize.sync({ alter: true });
    console.log('Database models synchronized successfully.');

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the PostgreSQL database:', error.message || error);
    process.exit(1);
  }
}

startServer();
