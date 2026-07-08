import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import type { Request, Response } from 'express';
import { UserModel } from '../models/User.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const createTokens = (user: { id: string; role: string; email: string }) => {
  const accessOptions: SignOptions = { expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'] };
  const refreshOptions: SignOptions = { expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'] };
  const accessToken = jwt.sign(user, env.JWT_ACCESS_SECRET, accessOptions);
  const refreshToken = jwt.sign(user, env.JWT_REFRESH_SECRET, refreshOptions);
  return { accessToken, refreshToken };
};

const safeUser = (user: { _id: unknown; name: string; email: string; role: string; avatar?: string }) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar ?? null
});

export const register = asyncHandler(async (request: Request, response: Response) => {
  const { name, email, password, role = 'customer' } = request.body as {
    name: string;
    email: string;
    password: string;
    role?: 'customer' | 'admin' | 'dealer';
  };

  const existing = await UserModel.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'Email already registered');
  }

  const user = await UserModel.create({ name, email, password, role });
  const tokens = createTokens({ id: String(user._id), role: user.role, email: user.email });
  user.refreshToken = tokens.refreshToken;
  await user.save();

  response.status(201).json({
    success: true,
    data: { user: safeUser(user), ...tokens }
  });
});

export const login = asyncHandler(async (request: Request, response: Response) => {
  const { email, password } = request.body as { email: string; password: string };
  const user = await UserModel.findOne({ email }).select('+password +refreshToken');

  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const tokens = createTokens({ id: String(user._id), role: user.role, email: user.email });
  user.refreshToken = tokens.refreshToken;
  await user.save();

  response.json({ success: true, data: { user: safeUser(user), ...tokens } });
});

export const refresh = asyncHandler(async (request: Request, response: Response) => {
  const { refreshToken } = request.body as { refreshToken: string };
  if (!refreshToken) {
    throw new ApiError(400, 'Refresh token is required');
  }

  const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { id: string; role: string; email: string };
  const user = await UserModel.findById(payload.id).select('+refreshToken');

  if (!user || user.refreshToken !== refreshToken) {
    throw new ApiError(401, 'Invalid refresh token');
  }

  const tokens = createTokens({ id: String(user._id), role: user.role, email: user.email });
  user.refreshToken = tokens.refreshToken;
  await user.save();

  response.json({ success: true, data: tokens });
});

export const logout = asyncHandler(async (request: Request, response: Response) => {
  const { refreshToken } = request.body as { refreshToken: string };
  if (refreshToken) {
    await UserModel.findOneAndUpdate({ refreshToken }, { $unset: { refreshToken: 1 } });
  }

  response.json({ success: true, data: { message: 'Logged out successfully' } });
});

export const googleLogin = asyncHandler(async (request: Request, response: Response) => {
  const { name, email, googleId, avatar } = request.body as {
    name: string;
    email: string;
    googleId: string;
    avatar?: string;
  };

  let user = await UserModel.findOne({ email });
  if (!user) {
    user = await UserModel.create({
      name,
      email,
      googleId,
      avatar,
      password: await bcrypt.hash(googleId, 12),
      role: 'customer'
    });
  }

  const tokens = createTokens({ id: String(user._id), role: user.role, email: user.email });
  user.refreshToken = tokens.refreshToken;
  await user.save();

  response.json({ success: true, data: { user: safeUser(user), ...tokens } });
});
