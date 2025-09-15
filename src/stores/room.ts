import { defineStore } from 'pinia'

export const useRoomStore = defineStore('room', {
  state: () => ({
    //
    moduleRoomCreate: false,
    moduleUpdate: false,
  }),

  actions: {
    //
    setModuleCreate(is: boolean) {
      this.moduleRoomCreate = is
    },
    setModuleUpdate(is: boolean) {
      this.moduleUpdate = is
    },
  },
})
