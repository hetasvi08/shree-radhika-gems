import { Router } from 'express';
import { createCrudRouter } from '../utils/crudRouter.js';
import { BlogModel } from '../models/Blog.js';
import { AppointmentModel } from '../models/Appointment.js';
import { CouponModel } from '../models/Coupon.js';
import { SettingModel } from '../models/Setting.js';
import { NotificationModel } from '../models/Notification.js';

export const contentRoutes = Router();

contentRoutes.use('/blogs', createCrudRouter(BlogModel, { searchFields: ['title', 'excerpt', 'category', 'tags'] }));
contentRoutes.use('/appointments', createCrudRouter(AppointmentModel, { searchFields: ['name', 'email', 'purpose'] }));
contentRoutes.use('/coupons', createCrudRouter(CouponModel));
contentRoutes.use('/settings', createCrudRouter(SettingModel));
contentRoutes.use('/notifications', createCrudRouter(NotificationModel));
