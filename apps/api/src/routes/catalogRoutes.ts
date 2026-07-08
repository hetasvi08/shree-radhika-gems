import { Router } from 'express';
import { createCrudRouter } from '../utils/crudRouter.js';
import { CategoryModel } from '../models/Category.js';
import { ProductModel } from '../models/Product.js';
import { CertificateModel } from '../models/Certificate.js';
import { ReviewModel } from '../models/Review.js';

export const catalogRoutes = Router();

catalogRoutes.use('/categories', createCrudRouter(CategoryModel));
catalogRoutes.use('/products', createCrudRouter(ProductModel, { searchFields: ['title', 'sku', 'description', 'tags'] }));
catalogRoutes.use('/certificates', createCrudRouter(CertificateModel, { searchFields: ['certificateNumber', 'labName', 'origin'] }));
catalogRoutes.use('/reviews', createCrudRouter(ReviewModel));
