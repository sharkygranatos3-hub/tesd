require('reflect-metadata');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const caseRoutes = require('./routes/cases');
const fivemRoutes = require('./routes/fivem');
const { initDB } = require('./db');
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/fivem', fivemRoutes);
initDB().then(()=>{
  const PORT = process.env.APP_PORT || 4000;
  app.listen(PORT, ()=> console.log('Server running on', PORT));
}).catch(e=>{ console.error('DB init failed', e); process.exit(1); });
