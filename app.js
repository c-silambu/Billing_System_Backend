require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const app = express();
const { connectDB } = require('./DB/db');

const localOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || [...localOrigins, ...configuredOrigins].includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true
}));

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/auth', require('./routes/authRoutes'));
app.use('/product', require('./routes/productrouter'));
app.use('/bill', require('./routes/billroutes'));
app.use('/dashboard', require('./routes/dashbordroutes'));

// In production Express serves the Vite build, so the app needs only one host.
const frontendDist = path.resolve(__dirname, '../billing-frontend/dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html')) {
      return res.sendFile(path.join(frontendDist, 'index.html'));
    }
    return next();
  });
}

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET && !process.env.JWD_KEY) {
    throw new Error('JWT_SECRET (or legacy JWD_KEY) is required in production');
  }
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});
