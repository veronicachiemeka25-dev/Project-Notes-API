const dns = require('node:dns');
dns.setServers(['8.8.8.8']);

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./database/connectDB.js');
const Requestlogger = require('./middlewares/logger.js');
const errorhandler = require('./middlewares/errorHandler.js');
const noteRoutes= require('./routes/note.route');
const authRoutes = require('./routes/auth.route');



const app = express();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());

// Home route - Welcome message for browser
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Project-Notes-API</h1>
    <p>Server is running successfully!</p>
    <p>Use Postman to test the API. See README.md for endpoints.</p>
    <ul>
      <li>POST /api/auth/register - Signup</li>
      <li>POST /api/auth/login - Login</li>
      <li>GET /api/notes - Get all notes</li>
      <li>POST /api/notes - Create a note</li>
    </ul>
  `);
});
 

app.use(cors('*'));

app.use(Requestlogger);

app.use('/api/notes',noteRoutes);
app.use('/api/auth', authRoutes);

app.use(errorhandler);


app.listen(PORT, () => {
    console.log (`Server is listening on Port ${PORT}`);
});