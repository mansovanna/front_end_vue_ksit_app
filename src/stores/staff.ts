import { defineStore } from 'pinia'

import { fetchStaff } from '@/server/database'
import { defaultStaffModel, type StaffModel } from '@/models/StaffModel'

export const useStaffStore = defineStore('staff', {
  state: () => ({
    staff_list: [] as StaffModel[],
    staffUpdate: { ...defaultStaffModel } as StaffModel,
    current_page: 1,
    last_page: 1,
    loading: false,
    moduleUpdate: false,
    isLoadingUpdate: false,
    moduleCreate: false,
    isLoadingCreate: false,
  }),
  actions: {
    async getStaffLists(page = 1) {
      this.loading = true
      setTimeout(async () => {
        const res: any = await fetchStaff(page, 5)
        this.staff_list = res.data
        this.current_page = res.current_page
        this.last_page = res.last_page
        this.loading = false
      }, 1500) // shorter for testing; change to 5000 if needed
    },

    // Form Update
    setModuleFormUpdate(staffUpdateData: StaffModel) {
      this.moduleUpdate = true
      this.staffUpdate = staffUpdateData
    },

    setModuleUpdateClose() {
      this.moduleUpdate = false
    },

    setModuleCreate() {
      this.moduleCreate = !this.moduleCreate
    },
    addStaff(data: StaffModel) {
      //
      this.setModuleCreate()
    },
  },
})
