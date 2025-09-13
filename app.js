// convert-api/app.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('🚀 API de Conversión funcionando');
});

// Celsius -> Fahrenheit
app.get('/convert/celsius-to-fahrenheit/:value', (req, res) => {
  const c = parseFloat(req.params.value);
  if (isNaN(c)) return res.status(400).json({ error: 'value must be a number' });
  const f = (c * 9/5) + 32;
  res.json({ input: c, output: f, from: 'celsius', to: 'fahrenheit' });
});

// Fahrenheit -> Celsius
app.get('/convert/fahrenheit-to-celsius/:value', (req, res) => {
  const f = parseFloat(req.params.value);
  if (isNaN(f)) return res.status(400).json({ error: 'value must be a number' });
  const c = (f - 32) * 5/9;
  res.json({ input: f, output: c, from: 'fahrenheit', to: 'celsius' });
});

// Km -> Miles
app.get('/convert/km-to-miles/:value', (req, res) => {
  const km = parseFloat(req.params.value);
  if (isNaN(km)) return res.status(400).json({ error: 'value must be a number' });
  const miles = km * 0.621371;
  res.json({ input: km, output: miles, from: 'km', to: 'miles' });
});

app.listen(port, () => {
  console.log(`✅ Convert API escuchando en http://localhost:${port}`);
});
