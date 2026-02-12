const serverless = require('serverless-http');
const express = require('express');
const path = require('path');
const morgan = require('morgan');

const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
  res.render('index', { title: 'Strona główna', message: 'Witaj świecie!' });
});

app.post('/', (req, res) => {
  res.send('Got a POST request');
});

app.put('/user', (req, res) => {
  res.send('Got a PUT request at /user');
});

app.delete('/user', (req, res) => {
  res.send('Got a DELETE request at /user');
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'O mnie' });
});

app.get('/gallery', (req, res) => {
  res.render('gallery', { title: 'Galeria' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Kontakt' });
});

app.post('/submit-form', (req, res) => {
  console.log(req.body);
  res.send('Formularz został wysłany!');
});

app.use((req, res) => {
  res.status(404).render('404', { title: 'Nie znaleziono' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { title: 'Błąd serwera' });
});

module.exports.handler = serverless(app);
