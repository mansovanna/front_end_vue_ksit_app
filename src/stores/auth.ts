import { defineStore } from 'pinia'
import type { RegisterModel } from '@/models/RegisterModel'
import router from '@/router'

export const useAuths = defineStore('auth', {
  state: () => ({
    user: null as null | RegisterModel | null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: false,
    isLoading: false,
    formData: <RegisterModel>{
      id_card: '',
      password: '',
      confirm_password: '',
      first_name: '',
      last_name: '',
      user_name: '',
      date_of_birth: '',
      address: '',
      phone: '',
      phone_parent: '',
      level: '',
      major: '',
      year: 0,
    },
    errorMessages: <Partial<Record<keyof RegisterModel, string>>>{
      id_card: '',
      password: '',
      confirm_password: '',
      first_name: '',
      last_name: '',
      date_of_birth: '',
      phone: '',
    },
  }),
  actions: {
    // Register
    register(formData: RegisterModel) {
      if (!formData) {
        alert('Please check formdata again!')
        return
      }

      this.isLoading = true

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false
        // redirect to login after "success"
        router.push({ name: 'login' })
        this.resetForm()
      }, 4000)
    },

    // Login ---------------

    login(formData: RegisterModel) {
      if (!formData) {
        alert('Please check formdata again!')
        return
      }

      this.isLoading = true

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false

        // Save user data and token
        this.setUser(formData, formData.id_card)

        // Redirect to dashboard or login page
        router.push({ name: 'student-home' })
      }, 4000)
    },

    // set user ----------------
    setUser(user: RegisterModel, token: string) {
      this.user = user
      this.token = token
      this.isAuthenticated = true
      localStorage.setItem('token', token)
    },
    loadUser() {
      const token = localStorage.getItem('token')
      if (token) {
        this.token = token
        this.isAuthenticated = true
        // Optionally fetch user data from API here
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      localStorage.removeItem('token')
    },

    // Reset form and errors
    resetForm() {
      this.formData = <RegisterModel>{
        id_card: '',
        password: '',
        confirm_password: '',
        first_name: '',
        last_name: '',
        user_name: '',
        date_of_birth: '',
        address: '',
        phone: '',
        phone_parent: '',
        level: '',
        major: '',
        year: 0,
      }
      Object.keys(this.errorMessages).forEach((key) => {
        this.errorMessages[key as keyof RegisterModel] = ''
      })
    },
  },
})
