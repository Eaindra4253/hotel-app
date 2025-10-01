export {};

declare global {
  type ApiResponse<T> = {
    data: T;
  };

  type ApiResponseList<T> = {
    data: T[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };

  type ApiErrorResponse = {
    message: string;
  };

  interface LoginResponse {
    accessToken: string;
    user: User;
  }

  interface User {
    id: number;
    username: string;
    email: string;
    password: string;
  }
}
