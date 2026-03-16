export interface ProductImage {
  fullUrl: string;
  miniatureUrl: string;
  tinyUrl: string;
}

export interface ProductAttribute {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  article: string;
  name: string;
  description: string;
  salePrice: number;
  minCount: number;
  quantity: number;
  images: ProductImage[];
  attributes: ProductAttribute[];
}

export interface Pagination {
  pageCount: number;
}

export interface ProductsData {
  pagination: Pagination;
  products: Product[];
}

export interface ProductsResponse {
  data: ProductsData;
}

export interface FilterItem {
  id: number;
  name: string;
}

export interface Filter {
  id: string;
  name: string;
  key: string;
  items: FilterItem[];
}

export interface FiltersResponse {
  data: {
    filters: Filter[];
  };
}
