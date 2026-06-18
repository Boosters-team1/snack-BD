import { BadRequestException } from '@nestjs/common';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

const ALLOWED_PRODUCT_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

function getS3Client(): S3Client {
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  if (!accessKeyId || !secretAccessKey) {
    throw new Error('AWS_ACCESS_KEY_ID 또는 AWS_SECRET_ACCESS_KEY가 설정되지 않았습니다.');
  }
  return new S3Client({
    region: process.env.AWS_REGION ?? 'ap-northeast-2',
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
}

function generateSafeFileName(originalName: string): string {
  const extension = originalName.split('.').pop()?.toLowerCase() ?? '';
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).slice(2, 8);
  return `products/${String(timestamp)}_${randomString}.${extension}`;
}

export async function uploadImageToS3(file: Express.Multer.File): Promise<string> {
  const bucketName = process.env.AWS_BUCKET_NAME;
  if (!bucketName) {
    throw new Error('AWS_BUCKET_NAME이 설정되지 않았습니다.');
  }

  const fileKey = generateSafeFileName(file.originalname);
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: fileKey,
    Body: file.buffer,
    ContentType: file.mimetype,
  });

  try {
    const client = getS3Client();
    await client.send(command);
    return fileKey;
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'NoSuchBucket') {
        throw new Error('S3 버킷을 찾을 수 없습니다.');
      }
      if (error.name === 'AccessDenied') {
        throw new Error('S3 접근 권한이 없습니다.');
      }
    }
    throw new Error('이미지 업로드에 실패했습니다.');
  }
}

export async function uploadValidatedProductImage(file: Express.Multer.File): Promise<string> {
  if (!ALLOWED_PRODUCT_IMAGE_MIME.has(file.mimetype)) {
    throw new BadRequestException('JPG, PNG, WEBP, AVIF 형식만 지원됩니다.');
  }
  try {
    const key = await uploadImageToS3(file);
    const cloudFrontDomain = process.env.CLOUDFRONT_DOMAIN;
    if (!cloudFrontDomain) {
      throw new Error('CLOUDFRONT_DOMAIN 환경변수가 설정되지 않았습니다.');
    }
    return `https://${cloudFrontDomain}/${key}`;
  } catch (error) {
    const message = error instanceof Error ? error.message : '이미지 업로드에 실패했습니다.';
    throw new BadRequestException(message);
  }
}
