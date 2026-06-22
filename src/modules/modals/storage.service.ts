import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { extname } from 'path';

/**
 * 상품 이미지를 Supabase Storage에 저장한다.
 * Render는 파일시스템이 휘발성이라 로컬 디스크 저장 대신 외부 스토리지를 사용한다.
 *
 * 필요 환경변수:
 * - SUPABASE_URL: 프로젝트 URL (예: https://<ref>.supabase.co)
 * - SUPABASE_SERVICE_ROLE_KEY: 서버 전용 service_role 키 (절대 클라이언트 노출 금지)
 * - SUPABASE_STORAGE_BUCKET: 공개 버킷 이름 (기본값 product-images)
 */
@Injectable()
export class StorageService {
  private readonly client: SupabaseClient | null;
  private readonly bucket: string;

  constructor(private readonly config: ConfigService) {
    const url = this.config.get<string>('SUPABASE_URL');
    const key = this.config.get<string>('SUPABASE_SERVICE_ROLE_KEY');
    this.bucket =
      this.config.get<string>('SUPABASE_STORAGE_BUCKET') ?? 'product-images';
    // 환경변수가 없으면 부팅은 시키되, 실제 업로드 시 명확히 실패시킨다.
    this.client = url && key ? createClient(url, key) : null;
  }

  private ensureClient(): SupabaseClient {
    if (!this.client) {
      throw new InternalServerErrorException(
        '이미지 스토리지(Supabase) 환경변수가 설정되지 않았습니다.',
      );
    }
    return this.client;
  }

  /** 파일을 업로드하고 공개 URL을 반환한다. */
  async upload(file: Express.Multer.File): Promise<string> {
    const client = this.ensureClient();
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(
      file.originalname,
    )}`;

    const { error } = await client.storage
      .from(this.bucket)
      .upload(filename, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });
    if (error) {
      throw new InternalServerErrorException(
        `이미지 업로드 실패: ${error.message}`,
      );
    }

    return client.storage.from(this.bucket).getPublicUrl(filename).data
      .publicUrl;
  }

  /** 공개 URL로부터 스토리지 경로를 추출해 삭제한다. 실패해도 치명적이지 않다. */
  async remove(publicUrl: string | null): Promise<void> {
    if (!publicUrl || !this.client) return;
    const marker = `/object/public/${this.bucket}/`;
    const idx = publicUrl.indexOf(marker);
    if (idx === -1) return;
    const objectPath = publicUrl.slice(idx + marker.length);
    await this.client.storage.from(this.bucket).remove([objectPath]);
  }
}
