import axios from 'axios';

const BASE_URL = 'https://market.eco07.ru';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export const getProducts = async (params?: { page?: number; sort?: string; category?: number | string }) => {
  const response = await apiClient.get('/api/v1/products', {
    params: {
      page: params?.page || 1,
      sort: params?.sort,
      category: params?.category,
    },
  });
  return response.data;
};

export const getProductById = async (id: string) => {
  const response = await apiClient.get(`/api/v1/products/${id}`);
  return response.data;
};

export const getFilters = async () => {
  const response = await apiClient.get('/api/v1/filters');
  return response.data;
};
