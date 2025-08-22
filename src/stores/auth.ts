// src/store/auth.ts
import { defineStore } from 'pinia'
import api from '../api/auth.js'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { id: number; name: string; email: string; role: string },
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role || null,
  },
  actions: {
    async login(credentials: { email: string; password: string }) {
      try {
        const res = await api.login(credentials)
        this.token = res.data.token
        this.user = res.data.user
        localStorage.setItem('token', this.token)

        // Redirect based on role
        if (this.user.role === 'admin') router.push('/admin')
        else if (this.user.role === 'staff') router.push('/staff')
        else router.push('/')
      } catch (err) {
        console.error('Login failed:', err)
        throw err
      }
    },

    async fetchUser() {
      if (!this.token) return
      try {
        const res = await api.me()
        this.user = res.data.user
      } catch (err) {
        this.logout()
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      router.push('/login')
    },
  },
})
