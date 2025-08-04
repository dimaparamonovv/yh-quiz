export type PageableResponse<T> = {
  limit: number;
  total: number;
  page: number;
  data: T;
};
