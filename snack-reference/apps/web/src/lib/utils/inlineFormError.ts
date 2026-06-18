const normalizeFormMessage = (s: string) => s.trim().replace(/[.!?…]+$/u, '').toLowerCase();

/** placeholder와 동일한 안내(문장부호만 다른 경우 포함)면 인라인 에러는 숨김 */
export function inlineFormError(
  message: string | undefined,
  placeholder: string,
): string | undefined {
  if (!message) return undefined;
  if (normalizeFormMessage(message) === normalizeFormMessage(placeholder)) return undefined;
  return message;
}
