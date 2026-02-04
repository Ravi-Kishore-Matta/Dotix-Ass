require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const routes = require('./routes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use('/', routes);

app.listen(process.env.PORT, () =>
  console.log(`Backend running on port ${process.env.PORT}`)
);
