import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { catalogRoutes } from './catalogRoutes.js';
import { contentRoutes } from './contentRoutes.js';
import { commerceRoutes } from './commerceRoutes.js';
import { ordersRoutes } from './ordersRoutes.js';
import { dealerRoutes } from './dealerRoutes.js';
import { adminRoutes } from './adminRoutes.js';

export const apiRoutes = Router();

apiRoutes.get('/health', (_request, response) => {
  response.json({ success: true, message: 'Shree Radhika Gems API is running' });
});

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/catalog', catalogRoutes);
apiRoutes.use('/content', contentRoutes);
apiRoutes.use('/commerce', commerceRoutes);
apiRoutes.use('/orders', ordersRoutes);
apiRoutes.use('/wholesale', dealerRoutes);
apiRoutes.use('/admin', adminRoutes);
