// app.js
const express = require('express');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const auth = require('./middleware/auth');

const app = express();
app.use(express.json());

app.use('/users', userRoutes);
app.use('/posts', auth, postRoutes);

module.exports = app;
