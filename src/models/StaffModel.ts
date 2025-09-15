export interface StaffModel {
  id?: number
  first_name: string
  last_name: string
  user_name: string
  email: string
  phone: string
  role: string
  roles: string
  status: 'active' | 'inactive'
  password?: string
  confirm_password?: string
  created_at?: string
  updated_at?: string
}

// Default object (used for reset / new entry)
export const defaultStaffModel: StaffModel = {
  first_name: '',
  last_name: '',
  user_name: '',
  email: '',
  phone: '',
  role: 'staff',
  roles: '',
  status: 'active',
}
