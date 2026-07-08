import { Router } from 'express';
import { createCrudRouter } from '../utils/crudRouter.js';
import { OrderModel } from '../models/Order.js';
import { OrderItemModel } from '../models/OrderItem.js';
import { WishlistModel } from '../models/Wishlist.js';

export const commerceRoutes = Router();

commerceRoutes.use('/orders', createCrudRouter(OrderModel, { searchFields: ['orderNumber', 'status', 'paymentStatus'] }));
commerceRoutes.use('/order-items', createCrudRouter(OrderItemModel, { searchFields: ['title', 'sku'] }));
commerceRoutes.use('/wishlists', createCrudRouter(WishlistModel));
