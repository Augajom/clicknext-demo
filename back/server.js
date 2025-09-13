const pool = require('./config/db.js');
const express = require('express');
const cors = require('cors');

// import routes
const indexRoute = require('./api/index.js');
const depositRoute = require('./api/deposit.js');
const transactionRoute = require('./api/transaction.js');

// init express
const app = express();

app.use(express.json());
app.use(cors());

// route
app.use('/api', indexRoute);
app.use('/api/deposit', depositRoute);
app.use('/api/transaction', transactionRoute);

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
