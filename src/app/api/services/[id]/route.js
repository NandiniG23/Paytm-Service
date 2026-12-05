import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Service from '@/models/Service';

export async function PUT(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const service = await Service.findById(params.id);
    if (!service) {
      return NextResponse.json({ message: 'Service not found.' }, { status: 404 });
    }

    const body = await request.json();
    const fields = [
      'title',
      'category',
      'shortDescription',
      'fullDescription',
      'turnaroundTime',
      'feeNote',
      'isFeatured',
      'isActive',
      'displayOrder',
    ];

    fields.forEach((field) => {
      if (body[field] !== undefined) service[field] = body[field];
    });

    if (body.features !== undefined) {
      service.features = Array.isArray(body.features)
        ? body.features
        : typeof body.features === 'string'
        ? body.features
            .split('\n')
            .map((f) => f.trim())
            .filter(Boolean)
        : [];
    }

    await service.save();
    return NextResponse.json({ message: 'Service updated successfully.', service });
  } catch {
    return NextResponse.json({ message: 'Failed to update service.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const service = await Service.findByIdAndDelete(params.id);
    if (!service) {
      return NextResponse.json({ message: 'Service not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Service deleted successfully.' });
  } catch {
    return NextResponse.json({ message: 'Failed to delete service.' }, { status: 500 });
  }
}
