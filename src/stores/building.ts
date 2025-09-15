import type { BuildingModel } from '@/models/BuildingModel'
import { building_list, rooms_list } from '@/server/database'
import { defineStore } from 'pinia'

export const useStoreBuilding = defineStore('building', {
  state: () => ({
    building_lists: [] as BuildingModel[],
    rooms: [] as any[],
    isLoading: false,
    moduleFormCreate: false,
    moduleUpdate: false,
  }),

  actions: {
    // Fetch all building records from the ref source
    async getBuildingAll() {
      this.isLoading = true
      setTimeout(async () => {
        const res: any = await building_list
        this.building_lists = res
        this.isLoading = false
      }, 500)
    },

    // Optional: Add a building (updates both store + source)
    addBuilding(newBuilding: BuildingModel) {
      building_list.value.push(newBuilding)
      this.getBuildingAll() // refresh list
    },

    // Toggle modal state
    toggleCreateModal() {
      this.moduleFormCreate = !this.moduleFormCreate
    },

    toggleUpdateModal() {
      this.moduleUpdate = !this.moduleUpdate
    },

    //
    getRoomByeBuildId(id: any) {
      this.isLoading = true

      setTimeout(() => {
        const buildingId = Number(id)

        this.rooms = rooms_list.value.filter((room) => room.building_id === buildingId)

        console.log(this.rooms)
        this.isLoading = false
      }, 500)
    },
  },

  //
})
