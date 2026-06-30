const express = require('express');
const app = express();

app.use(express.json());

const booksRouter = require('./routes/books');
const membersRouter = require('./routes/members');

app.use('/v1/books', booksRouter);
app.use('/v1/members', membersRouter);

module.exports = app;