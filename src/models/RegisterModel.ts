// RegisterModel

// RegisterModel.ts
export interface RegisterModel {
  id_card: string
  password: string
  confirm_password: string
  first_name: string
  last_name: string
  user_name?: string
  date_of_birth: string
  address?: string
  phone: string
  phone_parent?: string
  level?: string
  major?: string
  year?: number
}
