const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/api/health', (_req, res) => res.status(200).json({ status: 'ok', demo: true }));

app.get('/api/properties', (_req, res) => {
  res.json([
    { id: '1', title: 'Demo House', price: 100000, location: 'Demo City' },
    { id: '2', title: 'Demo Apartment', price: 75000, location: 'Demo Town' }
  ]);
});

app.listen(PORT, () => console.log(`Demo server running on port ${PORT}`));

module.exports = app;
