import { Router } from 'express';
import { createCrudRouter } from '../utils/crudRouter.js';
import { DealerModel } from '../models/Dealer.js';
import { RfqModel } from '../models/Rfq.js';

export const dealerRoutes = Router();

dealerRoutes.use('/dealers', createCrudRouter(DealerModel, { searchFields: ['companyName', 'contactPerson', 'email'] }));
dealerRoutes.use('/rfqs', createCrudRouter(RfqModel));
