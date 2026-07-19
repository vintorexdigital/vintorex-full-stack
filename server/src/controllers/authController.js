import bcrypt from 'bcryptjs';
import { z } from 'zod';
import User from '../models/User.js';
import { ROLES } from '../config/constants.js';
import { signAccessToken, signRefreshToken } from '../config/jwt.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(Object.values(ROLES)).optional(),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const register = asyncHandler(async (req, res) => {
  const body = registerSchema.parse(req.body);
  const existing = await User.findOne({ email: body.email.toLowerCase() });
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const passwordHash = await bcrypt.hash(body.password, 10);
  const user = await User.create({
    name: body.name,
    email: body.email,
    passwordHash,
    role: body.role || ROLES.CLIENT,
    phone: body.phone,
  });

  const payload = { sub: user._id.toString(), role: user.role, email: user.email };
  res.status(201).json({
    user: publicUser(user),
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  if (!user.isActive) return res.status(403).json({ error: 'Account disabled' });

  const payload = { sub: user._id.toString(), role: user.role, email: user.email };
  res.json({
    user: publicUser(user),
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  });
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: publicUser(user) });
});

function publicUser(u) {
  return {
    id: u._id.toString(),
    name: u.name,
    email: u.email,
    role: u.role,
    phone: u.phone,
    avatarUrl: u.avatarUrl,
    company: u.company,
  };
}
