import { BadRequestException } from '@nestjs/common';

/** Validates name, price, link — shared by create and update. */
export function validateProductCoreFields(
  name: string,
  price: number,
  linkUrl: string,
): { name: string; linkUrl: string } {
  const trimmedName = name.trim();
  if (trimmedName.length === 0 || trimmedName.length > 15) {
    throw new BadRequestException('상품명은 1자 이상 15자 이하여야 합니다.');
  }
  if (!/^[a-zA-Z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s]+$/.test(trimmedName)) {
    throw new BadRequestException('상품명에는 특수문자를 사용할 수 없습니다.');
  }

  if (!Number.isFinite(price) || !Number.isInteger(price) || price <= 0 || price > 1_000_000) {
    throw new BadRequestException('가격은 1원 이상 1,000,000원 이하여야 합니다.');
  }

  const trimmedLink = linkUrl.trim();
  if (!trimmedLink) {
    throw new BadRequestException('제품 링크를 입력해주세요.');
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(trimmedLink);
  } catch {
    throw new BadRequestException('올바른 URL 형식을 입력해주세요.');
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new BadRequestException('올바른 URL 형식을 입력해주세요.');
  }

  const afterProtocol = trimmedLink.slice(trimmedLink.indexOf('//') + 2);
  if (!afterProtocol.includes('.')) {
    throw new BadRequestException('올바른 URL 형식을 입력해주세요.');
  }

  return { name: trimmedName, linkUrl: trimmedLink };
}
