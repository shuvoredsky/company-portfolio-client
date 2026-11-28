import { apiClient } from './client';
import { type ApiResponse, type PublicSettings } from './types';

export async function getSettings(): Promise<ApiResponse<PublicSettings>> {
  const { data } = await apiClient.get<ApiResponse<PublicSettings>>('/settings');
  return data;
}

