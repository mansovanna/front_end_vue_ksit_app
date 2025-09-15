import { defineStore } from 'pinia'

export const useAlertStore = defineStore('alert', {
  state: () => ({
    id: null,
    isModuleDelete: false,
  }),

  getters: {
    id_state: (state) => state.id,
  },
  actions: {
    setModuleDelete(is: boolean) {
      //
      this.isModuleDelete = is
    },
  },
})
