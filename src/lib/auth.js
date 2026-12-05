import jwt from 'jsonwebtoken';
import connectDB from './db';
import User from '@/models/User';

const getJwtSecret = () =>
  process.env.JWT_SECRET || 'finseva_portal_jwt_secret_change_in_production_2026';

export function signToken(id) {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export async function requireAdminUser(request) {
  const authHeader = request.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { error: 'Authentication required. Please log in.', status: 401 };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return { error: 'Authentication required. Please log in.', status: 401 };
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    await connectDB();
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return { error: 'Account not found or inactive.', status: 401 };
    }
    if (!['admin', 'manager'].includes(user.role)) {
      return { error: 'Access denied. Administrator privileges required.', status: 403 };
    }
    return { user };
  } catch {
    return { error: 'Invalid or expired session token.', status: 401 };
  }
}
