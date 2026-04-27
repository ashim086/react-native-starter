import { client } from "./index";

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
};

export const authApi = {
  login: (payload: LoginPayload) =>
    client.post<never, LoginResponse>("/auth/login", payload),

  logout: () =>
    client.post<never, void>("/auth/logout"),

  me: () =>
    client.get<never, LoginResponse["user"]>("/auth/me"),
};
