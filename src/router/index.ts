import BuildingList from '@/views/admin/BuildingList.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import LeaveList from '@/views/admin/LeaveList.vue'
import PaymentList from '@/views/admin/PaymentList.vue'
import RequestStay from '@/views/admin/RequestStay.vue'
import StaffList from '@/views/admin/StaffList.vue'
import AnnouncementList from '@/views/admin/AnnouncementList.vue'
import Students from '@/views/admin/Students.vue'
import AdminScreen from '@/widgets/AdminScreen.vue'
import NotFound from '@/widgets/NotFound.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Policy from '@/views/admin/Policy.vue'
import Login from '@/views/auth/Login.vue'
import StudentScreen from '@/widgets/StudentScreen.vue'
import Home from '@/views/student/Home.vue'
import StaffLists from '@/views/student/StaffLists.vue'
import Policys from '@/views/student/Policys.vue'
import StudentProfile from '@/views/student/StudentProfile.vue'
import StudentEditProfile from '@/views/student/StudentEditProfile.vue'
import StudentSetting from '@/views/student/StudentSetting.vue'
import Profile from '@/views/admin/Profile.vue'
import EditProfile from '@/views/admin/EditProfile.vue'
import Setting from '@/views/admin/Setting.vue'
import HistoryPayment from '@/views/student/HistoryPayment.vue'
import HistoryLeave from '@/views/student/HistoryLeave.vue'
import StudentAnnouncement from '@/views/student/StudentAnnouncement.vue'
import RequestLeaveStudent from '@/views/student/RequestLeaveStudent.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    // Admin -------------------------------
    {
      path: '/admin',
      name: 'admin',
      component: AdminScreen,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: Dashboard,
        },
        {
          path: 'student',
          name: 'student',
          component: Students,
        },
        {
          path: 'stay-list',
          name: 'stay-list',
          component: RequestStay,
        },
        {
          path: 'leave-list',
          name: 'leave-list',
          component: LeaveList,
        },
        {
          path: 'payment-list',
          name: 'payment-list',
          component: PaymentList,
        },
        {
          path: 'building-list',
          name: 'building-list',
          component: BuildingList,
        },
        {
          path: 'stff-list',
          name: 'stff-list',
          component: StaffList,
        },
        {
          path: 'announcment-list',
          name: 'announcment-list',
          component: AnnouncementList,
        },
        {
          path: 'policy',
          name: 'policy',
          component: Policy,
        },
        {
          path: 'profile',
          name: 'profile',
          component: Profile,
        },
        {
          path: 'edit-profile',
          name: 'edit-profile',
          component: EditProfile,
        },
        {
          path: 'setting',
          name: 'setting',
          component: Setting,
        },
      ],
    },

    // Student ----------------------
    {
      path: '/',
      name: 'user',
      component: StudentScreen,
      children: [
        {
          path: '',
          name: 'home',
          component: Home,
        },
        {
          path: 'student-staff',
          name: 'student-staff',
          component: StaffLists,
        },
        {
          path: 'student-policy',
          name: 'student-policy',
          component: Policys,
        },
        {
          path: 'student-profile',
          name: 'student-profile',
          component: StudentProfile,
        },
        {
          path: 'student-edit-profile',
          name: 'student-edit-profile',
          component: StudentEditProfile,
        },
        {
          path: 'student-setting',
          name: 'student-setting',
          component: StudentSetting,
        },
        {
          path: 'history-payment',
          name: 'history-payment',
          component: HistoryPayment,
        },
        {
          path: 'history-leave',
          name: 'history-leave',
          component: HistoryLeave,
        },
        {
          path: 'student-announcement',
          name: 'student-announcement',
          component: StudentAnnouncement,
        },
        {
          path: 'form-request-leave',
          name: 'form-request-leave',
          component: RequestLeaveStudent,
        },
      ],
    },

    // 404
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFound,
    },
  ],
})

export default router
