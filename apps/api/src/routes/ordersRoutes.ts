import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getMyOrders, getOrderById, cancelOrder, reorderOrder, getOrderInvoice } from '../controllers/ordersController.js';

export const ordersRoutes = Router();

ordersRoutes.use(requireAuth);

ordersRoutes.get('/my-orders', getMyOrders);
ordersRoutes.get('/:id/invoice', getOrderInvoice);
ordersRoutes.post('/:id/reorder', reorderOrder);
ordersRoutes.put('/:id/cancel', cancelOrder);
ordersRoutes.get('/:id', getOrderById);