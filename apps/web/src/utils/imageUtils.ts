/**
 * Image utilities for product management
 * Includes compression, optimization, and validation
 */

export interface ImageCompressOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

export interface CompressedImage {
  blob: Blob;
  width: number;
  height: number;
  size: number;
  mimeType: string;
}

/**
 * Compress an image file before upload
 * @param file Image file to compress
 * @param options Compression options
 * @returns Promise with compressed blob and dimensions
 */
export const compressImage = async (
  file: File,
  options: ImageCompressOptions = {}
): Promise<CompressedImage> => {
  const {
    maxWidth = 1920,
    maxHeight = 1440,
    quality = 0.85
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Calculate new dimensions maintaining aspect ratio
        if (width > maxWidth || height > maxHeight) {
          const aspectRatio = width / height;

          if (width > height) {
            width = maxWidth;
            height = Math.round(width / aspectRatio);
          } else {
            height = maxHeight;
            width = Math.round(height * aspectRatio);
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to compress image'));
              return;
            }

            resolve({
              blob,
              width,
              height,
              size: blob.size,
              mimeType: blob.type
            });
          },
          file.type || 'image/jpeg',
          quality
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Validate image file type and size
 * @param file Image file to validate
 * @param maxSizeMB Maximum file size in MB
 * @returns Error message if invalid, null if valid
 */
export const validateImageFile = (
  file: File,
  maxSizeMB: number = 5
): string | null => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!validTypes.includes(file.type)) {
    return `Invalid file type. Supported types: JPEG, PNG, WebP, GIF`;
  }

  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return `File size exceeds ${maxSizeMB}MB limit`;
  }

  return null;
};

/**
 * Generate responsive image srcset string
 * @param imageUrl Base image URL
 * @returns Srcset string for responsive images
 */
export const generateSrcset = (imageUrl: string): string => {
  return `${imageUrl}?w=300 300w, ${imageUrl}?w=600 600w, ${imageUrl}?w=1200 1200w`;
};

/**
 * Create a placeholder image (LQIP - Low Quality Image Placeholder)
 * @param file Image file
 * @returns Promise with base64 placeholder string
 */
export const generatePlaceholder = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    compressImage(file, {
      maxWidth: 50,
      maxHeight: 50,
      quality: 0.6
    })
      .then((compressed) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve(e.target?.result as string);
        };
        reader.onerror = () => reject(new Error('Failed to generate placeholder'));
        reader.readAsDataURL(compressed.blob);
      })
      .catch(reject);
  });
};

/**
 * Convert blob to base64 string
 * @param blob Blob object
 * @returns Promise with base64 string
 */
export const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = () => reject(new Error('Failed to convert blob to base64'));
    reader.readAsDataURL(blob);
  });
};

/**
 * Check if image is portrait or landscape
 * @param file Image file
 * @returns Promise with orientation ('portrait' or 'landscape')
 */
export const getImageOrientation = (file: File): Promise<'portrait' | 'landscape'> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const orientation = img.width >= img.height ? 'landscape' : 'portrait';
        resolve(orientation);
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Get image dimensions
 * @param file Image file
 * @returns Promise with width and height
 */
export const getImageDimensions = (
  file: File
): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height
        });
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Calculate file size in human readable format
 * @param bytes File size in bytes
 * @returns Formatted file size string
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};
