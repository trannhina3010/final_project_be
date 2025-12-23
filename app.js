require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');
const path = require('path');

const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/users');
const photoRoutes = require('./routes/photos');
const commentRoutes = require('./routes/comments');

const auth = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');

const app = express();

/* ===== DB ===== */
mongoose.connect(process.env.MONGO_URI);

/* ===== BASIC MIDDLEWARE ===== */
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

/* ===== SERVE STATIC IMAGES ===== */
app.use('/images', express.static(path.join(__dirname, 'images')));

/* ===== PUBLIC ROUTES ===== */
app.use('/admin', adminRoutes);
app.use('/user', userRoutes);

/* ===== AUTH GUARD ===== */
app.use(auth);

/* ===== PROTECTED ROUTES ===== */
app.use('/', photoRoutes);
app.use('/', commentRoutes);

/* ===== ERROR HANDLER ===== */
app.use(errorHandler);

app.listen(process.env.PORT, () =>
  console.log(`Backend running :${process.env.PORT}`)
);
