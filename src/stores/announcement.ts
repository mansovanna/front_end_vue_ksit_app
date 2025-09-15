import { defineStore } from 'pinia'

export const useAnnouncementStore = defineStore('announ', {
  state: () => ({
    isModuleCreate: false,
    isModuleUpdate: false,
    announcements: [],
  }),
  actions: {
    setModuleCeate() {
      this.isModuleCreate = !this.isModuleCreate
    },
    setModuleUpdate(bool: boolean) {
      this.isModuleUpdate = bool
    },

    //
    // SET TO API
    create(formData: object) {
      console.log(formData)
    },

    // update
    updateAnnouncement(formData: object) {
      console.log(formData)
    },
  },
})
