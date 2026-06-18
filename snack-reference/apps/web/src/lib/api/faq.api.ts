import type { FaqItem } from '@/types/faq.types';
import { cookieFetch } from './fetchClient.api';

export const getFaqItems = async (): Promise<FaqItem[]> => {
  return cookieFetch<FaqItem[]>('/faq');
};
