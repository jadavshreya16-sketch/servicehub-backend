const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const providers = require('./data/providers.json');

// Home route
app.get('/', (req, res) => {
  res.send("ServiceHub API is running 🚀");
});

// Get all providers
app.get('/providers', (req, res) => {
  res.json(providers);
});

// Get providers by service
app.get('/providers/:service', (req, res) => {
  const service = req.params.service.toLowerCase();

  const result = providers.filter(
    p => p.service.toLowerCase() === service
  );

  res.json(result);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});