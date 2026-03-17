const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/termine', require('./routes/termine'));
app.use('/api/patienten', require('./routes/patienten'));

app.listen(process.env.PORT, () => {
    console.log(`🚀 Server läuft auf Port ${process.env.PORT}`);
});