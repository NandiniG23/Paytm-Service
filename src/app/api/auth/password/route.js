import { NextResponse } from 'next/server';
import { requireAdminUser, signToken } from '@/lib/auth';
import User from '@/models/User';

export async function PUT(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { currentPassword, newPassword } = await request.json();
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { message: 'Current password and new password (min 6 chars) are required.' },
        { status: 400 }
      );
    }

    const user = await User.findById(auth.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) {
      return NextResponse.json({ message: 'Current password is incorrect.' }, { status: 400 });
    }

    user.password = newPassword;
    await user.save();

    const token = signToken(user._id);
    return NextResponse.json({ message: 'Password updated successfully.', token });
  } catch {
    return NextResponse.json({ message: 'Failed to update password.' }, { status: 500 });
  }
}
