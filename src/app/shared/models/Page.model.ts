export interface Page<T> {
  totalRecords: number;
  currentPage: number;
  data: T[];
}
