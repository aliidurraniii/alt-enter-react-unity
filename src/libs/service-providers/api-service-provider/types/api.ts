export type ApiResponse<T = unknown> = {
  data: T;
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
};

export type PaginatedResponse<T = unknown> = {
  success: boolean;
  message?: string;
  data: {
    items: T[];
    total: number;
    page: number;
    size: number;
    pages: number;
  };
  errors?: Record<string, string[]>;
};

export type ApiError = {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
};
