export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  createdAt: string;
}

export interface CreateUserDTO {
  name: string;
  email?: string;
}

export interface UpdateUserDTO {
  name?: string;
  email?: string;
}
