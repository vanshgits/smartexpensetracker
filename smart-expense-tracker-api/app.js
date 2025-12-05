// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const passport = require('passport');
const cookieSession = require('cookie-session');

const connectDB = require('./config/db');
const configurePassport = require('./config/passport');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const errorHandler = require('./middleware/errorHandler');

// ROUTES
const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const expensesRouter = require('./routes/expenses');
const categoriesRouter = require('./routes/categories');
const dashboardRouter = require('./routes/dashboard');

const app = express();

// -----------------------------
// CONNECT DATABASE
// -----------------------------
connectDB();

// -----------------------------
// MIDDLEWARE
// -----------------------------
app.use(morgan('dev'));
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session cookie for OAuth
app.use(cookieSession({
  name: 'session',
  keys: [process.env.SESSION_SECRET || 'secretkey'],
  maxAge: 24 * 60 * 60 * 1000 // 24 hours
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());
configurePassport();

// Static folder (optional)
app.use(express.static(path.join(__dirname, 'public')));

// -----------------------------
// ROUTES
// -----------------------------
app.use('/', indexRouter);
app.use('/auth', authRouter);
app.use('/expenses', expensesRouter);
app.use('/categories', categoriesRouter);
app.use('/dashboard', dashboardRouter);

// Swagger UI documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Global error handler
app.use(errorHandler);

module.exports = app;
