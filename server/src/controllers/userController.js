import { z } from 'zod';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signAccessToken, signRefreshToken } from '../config/jwt.js';
import { ROLES } from '../config/constants.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

// Admin-managed users (super_admin / admin only).
const updateSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  role: z.enum(Object.values(ROLES)).optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
  isActive: z.boolean().optional(),
  password: z.string().min(8).optional(),
});

export const listUsers = asyncHandler(async (req, res) => {
  const { role } = req.query;
  const filter = role ? { role } : {};
  const users = await User.find(filter).select('-passwordHash').sort({ createdAt: -1 });
  res.json({ users });
});

export const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

export const createUser = asyncHandler(async (req, res) => {
  const body = z
    .object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(8),
      role: z.enum(Object.values(ROLES)).default('client'),
      phone: z.string().optional(),
    })
    .parse(req.body);

  const existing = await User.findOne({ email: body.email.toLowerCase() });
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const passwordHash = await bcrypt.hash(body.password, 10);
  const user = await User.create({
    name: body.name,
    email: body.email,
    passwordHash,
    role: body.role,
    phone: body.phone,
  });
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

export const updateUser = asyncHandler(async (req, res) => {
  const data = updateSchema.parse(req.body);
  const update = { ...data };
  if (data.password) update.passwordHash = await bcrypt.hash(data.password, 10);
  delete update.password;

  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ success: true });
});

// Issue a fresh token for an existing session (used by admin "impersonate"/re-auth flows).
export const issueToken = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const payload = { sub: user._id.toString(), role: user.role, email: user.email };
  res.json({ accessToken: signAccessToken(payload), refreshToken: signRefreshToken(payload) });
});
