// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Create data folder and file if not exists
const dataFile = path.join(__dirname, 'data', 'water-points.json');

if (!fs.existsSync(path.dirname(dataFile))) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
}

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, '[]');
}

// Middleware
app.use(express.static('public'));
app.use(express.static('.')); // serve index.html
app.use(express.json());

// Save a new water point
app.post('/report', (req, res) => {
  const newData = req.body;
  const data = JSON.parse(fs.readFileSync(dataFile));
  data.push(newData);
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  console.log("New report saved:", newData.name);
  res.json({ message: "Thank you! Water point reported." });
});

// Get all water points
app.get('/points', (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile));
  res.json(data);
});

// Start server
app.listen(PORT, () => {
  console.log(`🌍 WaterWatch running at http://localhost:${PORT}`);
  console.log(`👉 Open in browser to report water points`);
});