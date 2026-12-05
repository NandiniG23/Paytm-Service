import fs from 'fs/promises';
import path from 'path';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function saveUploadedFile(file, subFolder, allowedExts) {
  if (!file || typeof file === 'string' || !file.name) {
    return null;
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!allowedExts.includes(ext)) {
    throw new Error(`Invalid file type. Allowed extensions: ${allowedExts.join(', ')}`);
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Uploaded file exceeds the 5 MB limit.');
  }

  const uploadDir = path.join(process.cwd(), 'uploads', subFolder);
  await fs.mkdir(uploadDir, { recursive: true });

  const safeBase = path
    .basename(file.name, ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);
  const storedName = `${Date.now()}_${safeBase}${ext}`;
  const fullPath = path.join(uploadDir, storedName);

  const arrayBuffer = await file.arrayBuffer();
  await fs.writeFile(fullPath, Buffer.from(arrayBuffer));

  return {
    storedName,
    originalName: file.name,
    publicPath: `/api/uploads/${subFolder}/${storedName}`,
  };
}

export async function deleteUploadedFile(storedPath) {
  if (!storedPath) return;
  try {
    let relative = storedPath;
    if (storedPath.startsWith('/api/uploads/')) {
      relative = storedPath.replace('/api/uploads/', 'uploads/');
    } else if (storedPath.startsWith('/uploads/')) {
      relative = storedPath.replace('/uploads/', 'uploads/');
    }
    const fullPath = path.join(process.cwd(), relative);
    await fs.unlink(fullPath);
  } catch {
    // Ignore missing files on cleanup
  }
}
