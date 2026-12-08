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

app.use(cors('*'));

app.use(Requestlogger);

app.use('/api/notes',noteRoutes);
app.use('/api/auth', authRoutes);

app.use(errorhandler);


app.listen(PORT, () => {
    console.log (`Server is listening on Port ${PORT}`);
});