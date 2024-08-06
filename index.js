
const express = require('express');
const app = express();
const path = require('path');
const port = 80;


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/index.html'));
});

app.get('/event', (req, res) => {
  res.sendFile(path.join(__dirname, '/event.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, '/contact.html'));
});

app.get('/job', (req, res) => {
  res.sendFile(path.join(__dirname, '/job.html'));
});

app.get('/our-team', (req, res) => {
  res.sendFile(path.join(__dirname, '/our-team.html'));
});

app.use((req, res, next) => {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.sendFile(path.join(__dirname, '/error.html'));
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
