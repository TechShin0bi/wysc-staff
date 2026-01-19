import { Staff } from "./school";

/* ---------------------- USER ---------------------- */
export interface User {
  id: string;
  username: string;
  email: string;
  staff: Staff | null;
  first_name: string;
  last_name: string;
  blocked_at: string | null;
  last_login: string | null;
  created_at: string;
}



export type AuthResponse = {
    user: User;
    access: string;
    refresh: string;
};