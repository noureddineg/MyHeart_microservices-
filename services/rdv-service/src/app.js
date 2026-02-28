require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const sequelize = require('./config/database');
const rdvRoutes = require('./routes/rdvRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Routes
app.use('/api/rdv', rdvRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'RDV Service is running', timestamp: new Date() });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Database sync & server start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base de données établie.');
    await sequelize.sync({ alter: true });
    console.log('Modèles synchronisés.');
    app.listen(PORT, () => {
      console.log(`RDV Service démarré sur le port ${PORT}`);
    });
  } catch (error) {
    console.error('Impossible de démarrer le serveur:', error);
    process.exit(1);
  }
};

startServer();
