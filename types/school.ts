/* ---------------------- STAFF ---------------------- */
export interface Staff {
  id: string;
  full_name: string; // FK (user ID)
  user: string; // FK (user ID)
  campus: Campus | null;
  role: Role | null;
  created_at: string;
  updated_at: string;
}

/* ---------------------- CAMPUS ---------------------- */
export interface Campus {
  id: string;
  deleted_at: string | null;
  name: string;
  code: string;
  phone: string;
  email: string;
  is_main_campus: boolean;
  is_active: boolean;
  last_updated_by: string | null;
  deleted_by: string | null;
  school: string;     // FK (school ID)
  address: string;    // FK (address ID)
}

/* ---------------------- ROLE ---------------------- */
export interface Role {
  id: string;
  name: string;
  school_type: "university" | "college" | string; // expand if needed
  created_at: string;
  updated_at: string;
}
