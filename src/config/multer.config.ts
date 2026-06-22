import { BadRequestException } from '@nestjs/common';
import { memoryStorage } from 'multer';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';

// 메모리 저장: 파일을 버퍼로 받아 Supabase Storage로 업로드한다.
// (Render는 디스크가 휘발성이라 로컬 저장은 사용하지 않음)
export const multerConfig: MulterOptions = {
  storage: memoryStorage(),
  fileFilter: (
    _req,
    file: Express.Multer.File,
    cb: (err: Error | null, accept: boolean) => void,
  ) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new BadRequestException('이미지 파일만 업로드 가능합니다.'), false);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 },
};
