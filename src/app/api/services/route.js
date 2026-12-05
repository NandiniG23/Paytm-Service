import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { requireAdminUser } from '@/lib/auth';
import { slugify } from '@/lib/helpers';
import Service from '@/models/Service';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');

    const filter = { isActive: true };
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.isFeatured = true;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { shortDescription: regex }, { category: regex }];
    }

    const services = await Service.find(filter).sort({ displayOrder: 1, createdAt: -1 });
    return NextResponse.json({ services });
  } catch {
    return NextResponse.json({ message: 'Failed to load services.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const body = await request.json();
    const {
      title,
      category,
      shortDescription,
      fullDescription,
      features,
      turnaroundTime,
      feeNote,
      isFeatured,
      isActive,
      displayOrder,
    } = body;

    if (!title?.trim() || !category?.trim() || !shortDescription?.trim()) {
      return NextResponse.json(
        { message: 'Title, category, and short description are required.' },
        { status: 400 }
      );
    }

    const baseSlug = slugify(title);
    let slug = baseSlug;
    let counter = 1;
    while (await Service.findOne({ slug })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const service = await Service.create({
      title: title.trim(),
      slug,
      category,
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription || shortDescription,
      features: Array.isArray(features)
        ? features
        : typeof features === 'string'
        ? features
            .split('\n')
            .map((f) => f.trim())
            .filter(Boolean)
        : [],
      turnaroundTime,
      feeNote,
      isFeatured: Boolean(isFeatured),
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      displayOrder: Number(displayOrder) || 0,
    });

    return NextResponse.json({ message: 'Service created successfully.', service }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to create service.' },
      { status: 500 }
    );
  }
}
