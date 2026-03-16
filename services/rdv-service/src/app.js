require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const axios = require('axios'); // Ajouté pour Opossum
const CircuitBreaker = require('opossum'); // Ajouté pour Opossum
const sequelize = require('./config/database');
const rdvRoutes = require('./routes/rdvRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


const { Kafka } = require('kafkajs');
const kafka = new Kafka({ clientId: 'rdv-service', brokers: ['localhost:9092'] });
const producer = kafka.producer();

const sendRdvEvent = async (rdvData) => {
  await producer.connect();
  await producer.send({
    topic: 'rdv-topic',
    messages: [{ value: JSON.stringify({ event: 'RDV_CREATED', data: rdvData }) }]
  });
  await producer.disconnect();
};

const fetchMedecin = async (id) => {
  const response = await axios.get(`http://api-gateway:8080/medecins/api/medecins/${id}`);
  return response.data;
};

const breaker = new CircuitBreaker(fetchMedecin, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000
});

breaker.fallback(() => ({ 
  status: "DEGRADED", 
  message: "Circuit Ouvert par Opossum : Le service Médecin est indisponible. Résilience activée." 
}));

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Routes
app.use('/api/rdv', rdvRoutes);

// ROUTE DE TEST OPOSSUM POUR LE RAPPORT
app.get('/api/rdv/test-resilience/:id', async (req, res) => {
  try {
    const result = await breaker.fire(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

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