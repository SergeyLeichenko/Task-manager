export interface LoginPayload {
  first_name?: string;
  last_name?: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  email: string;
  first_name?: string |undefined;
  last_name?: string | undefined;
}
