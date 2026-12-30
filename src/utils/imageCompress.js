/**
 * Compresses & resizes an image client-side before uploading so multi-image
 * payloads stay safely below Vercel's 4.5MB serverless request body limit.
 */
export async function compressImageFile(file, { maxDimension = 1600, quality = 0.82 } = {}) {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
  if (!validTypes.includes(file.type)) {
    throw new Error(`${file.name}: Unsupported image format. Use JPG, PNG, or WEBP.`);
  }

  // Small files under 450KB can be uploaded directly without re-encoding
  if (file.size <= 450 * 1024) {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;

  let targetWidth = width;
  let targetHeight = height;

  if (width > maxDimension || height > maxDimension) {
    if (width >= height) {
      targetWidth = maxDimension;
      targetHeight = Math.round((height / width) * maxDimension);
    } else {
      targetHeight = maxDimension;
      targetWidth = Math.round((width / height) * maxDimension);
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const outputType = file.type === 'image/png' ? 'image/png' : 'image/webp';
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, outputType, quality)
  );

  if (!blob) {
    return file;
  }

  const ext = outputType === 'image/png' ? 'png' : 'webp';
  const cleanName = file.name.replace(/\.[^.]+$/, '');
  return new File([blob], `${cleanName}.${ext}`, { type: outputType });
}
