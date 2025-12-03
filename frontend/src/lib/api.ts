import { supabase } from './supabase';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function getAuthToken(): Promise<string | null> {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token || null;
}

async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const token = await getAuthToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Erro desconhecido' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  // Assets
  getAssets: (params?: {
    search?: string;
    status?: string;
    category_id?: string;
    page?: number;
    pageSize?: number;
  }) => {
    const query = new URLSearchParams();
    if (params?.search) query.append('search', params.search);
    if (params?.status) query.append('status', params.status);
    if (params?.category_id) query.append('category_id', params.category_id);
    if (params?.page) query.append('page', params.page.toString());
    if (params?.pageSize) query.append('pageSize', params.pageSize.toString());
    
    return fetchWithAuth(`/assets?${query.toString()}`);
  },

  createAsset: (data: any) => fetchWithAuth('/assets', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  updateAsset: (id: string, data: any) => fetchWithAuth(`/assets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  deleteAsset: (id: string) => fetchWithAuth(`/assets/${id}`, {
    method: 'DELETE',
  }),

  baixarAsset: (id: string) => fetchWithAuth(`/assets/${id}/baixar`, {
    method: 'POST',
  }),

  // Categories
  getCategories: () => fetchWithAuth('/categories'),

  createCategory: (data: any) => fetchWithAuth('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  updateCategory: (id: string, data: any) => fetchWithAuth(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  deleteCategory: (id: string) => fetchWithAuth(`/categories/${id}`, {
    method: 'DELETE',
  }),

  // Metrics
  getMetrics: () => fetchWithAuth('/metrics'),
};

