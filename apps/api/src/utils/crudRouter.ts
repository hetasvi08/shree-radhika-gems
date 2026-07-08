import { Router } from 'express';
import type { Model } from 'mongoose';
import { asyncHandler } from './asyncHandler.js';
import { ApiError } from './apiError.js';

const buildQuery = (query: Record<string, string | undefined>) => {
  const filter: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === '') {
      continue;
    }

    if (['page', 'limit', 'sort', 'search'].includes(key)) {
      continue;
    }

    filter[key] = value;
  }

  return filter;
};

export const createCrudRouter = <T>(model: Model<T>, options?: { searchFields?: string[] }) => {
  const router = Router();

  router.get(
    '/',
    asyncHandler(async (request, response) => {
      const { page = '1', limit = '20', sort = '-createdAt', search } = request.query as Record<string, string>;
      const filter = buildQuery(request.query as Record<string, string | undefined>);

      if (search && options?.searchFields?.length) {
        filter.$or = options.searchFields.map((field) => ({ [field]: { $regex: search, $options: 'i' } }));
      }

      const pageNumber = Math.max(Number(page) || 1, 1);
      const pageSize = Math.min(Math.max(Number(limit) || 20, 1), 100);
      const [items, total] = await Promise.all([
        model.find(filter).sort(sort).skip((pageNumber - 1) * pageSize).limit(pageSize),
        model.countDocuments(filter)
      ]);

      response.json({
        success: true,
        data: {
          items,
          page: pageNumber,
          limit: pageSize,
          total,
          pages: Math.ceil(total / pageSize)
        }
      });
    })
  );

  router.get(
    '/:id',
    asyncHandler(async (request, response) => {
      const item = await model.findById(request.params.id);

      if (!item) {
        throw new ApiError(404, 'Resource not found');
      }

      response.json({ success: true, data: item });
    })
  );

  router.post(
    '/',
    asyncHandler(async (request, response) => {
      const created = await model.create(request.body);
      response.status(201).json({ success: true, data: created });
    })
  );

  router.patch(
    '/:id',
    asyncHandler(async (request, response) => {
      const updated = await model.findByIdAndUpdate(request.params.id, request.body, {
        new: true,
        runValidators: true
      });

      if (!updated) {
        throw new ApiError(404, 'Resource not found');
      }

      response.json({ success: true, data: updated });
    })
  );

  router.delete(
    '/:id',
    asyncHandler(async (request, response) => {
      const deleted = await model.findByIdAndDelete(request.params.id);

      if (!deleted) {
        throw new ApiError(404, 'Resource not found');
      }

      response.status(204).send();
    })
  );

  return router;
};
