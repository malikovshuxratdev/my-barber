export interface RegisterData {
  username: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}

export interface RegisterResponse {
  success: boolean;
  token: string;
}
