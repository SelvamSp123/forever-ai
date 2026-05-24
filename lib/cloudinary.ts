import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload an image to Cloudinary
 * @param file - File object to upload
 * @param folder - Optional folder to store the file in
 * @returns Promise with upload result
 */
export async function uploadImage(file: File, folder = 'foreverai'): Promise<{
  url: string;
  publicId: string;
}> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder,
          resource_type: 'auto', // automatically detects image vs video
        },
        (error, result) => {
          if (error) reject(error);
          else resolve({ url: result?.secure_url || '', publicId: result?.public_id || '' });
        }
      )
      .end(buffer);
  });
}

/**
 * Delete an image from Cloudinary
 * @param publicId - Public ID of the file to delete
 * @returns Promise with deletion result
 */
export async function deleteImage(publicId: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(publicId, (error, result) => {
      if (error) reject(error);
      else resolve(result?.result === 'ok');
    });
  });
}

/**
 * Get optimized URL for an image
 * @param publicId - Public ID of the image
 * @param options - Transformation options
 * @returns Optimized image URL
 */
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | number;
    format?: 'auto' | string;
    crop?: string;
  } = {}
): string {
  return cloudinary.url(publicId, {
    ...options,
    fetch_format: options.format || 'auto',
    quality: options.quality || 'auto',
  });
}