import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { signToken } from '@/lib/auth';
import { isValidEmail } from '@/lib/helpers';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!isValidEmail(email) || !password) {
      return NextResponse.json(
        { message: 'Valid email and password are required.' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    if (!user.isActive) {
      return NextResponse.json({ message: 'Your account has been deactivated.' }, { status: 403 });
    }

    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signToken(user._id);
    return NextResponse.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json({ message: 'Login failed. Please try again.' }, { status: 500 });
  }
}
