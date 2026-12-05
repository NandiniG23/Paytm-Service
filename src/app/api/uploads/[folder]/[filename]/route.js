import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { requireAdminUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const ALLOWED_FOLDERS = ['resumes', 'kyc'];

export async function GET(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { folder, filename } = params;
    if (!ALLOWED_FOLDERS.includes(folder)) {
      return NextResponse.json({ message: 'Invalid folder.' }, { status: 400 });
    }

    const safeFilename = path.basename(filename);
    const fullPath = path.join(process.cwd(), 'uploads', folder, safeFilename);
    const fileBuffer = await fs.readFile(fullPath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
      },
    });
  } catch {
    return NextResponse.json({ message: 'File not found.' }, { status: 404 });
  }
}
