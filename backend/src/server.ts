import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'path';

// Routers
import productsRouter from './modules/products/products.router';
import ordersRouter from './modules/orders/orders.router';
import customersRouter from './modules/customers/customers.router';
import promotionsRouter from './modules/promotions/promotions.router';
import dashboardRouter from './modules/dashboard/dashboard.router';
import categoriesRouter from './modules/categories/categories.router';
import authRouter from './modules/auth/auth.router';
import usersRouter from './modules/users/users.router';

const app = express();

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // For development with Vite
}));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api/', limiter);

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/customers', customersRouter);
app.use('/api/coupons', promotionsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
