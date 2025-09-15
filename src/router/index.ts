import AdminLayouts from '@/layouts/AdminLayouts.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import NotFound from '@/widgets/NotFound.vue'
import { useThemeStore } from '@/stores/darkMode'
import { createRouter, createWebHistory } from 'vue-router'
import BuildingList from '@/views/admin/BuildingList.vue'
import Staff from '@/views/admin/Staff.vue'
import Announcement from '@/views/admin/Announcement.vue'
import StaffView from '@/views/admin/StaffView.vue'
import BuildingDetails from '@/views/admin/BuildingDetails.vue'
import RoomList from '@/views/admin/RoomList.vue'
import AssignStudent from '@/views/admin/AssignStudent.vue'
import PaymentList from '@/views/admin/PaymentList.vue'
import StudentLayouts from '@/layouts/StudentLayouts.vue'
import Home from '@/views/user/Home.vue'
import StudentProfile from '@/views/admin/StudentProfile.vue'
import LeaveRequest from '@/views/admin/LeaveRequest.vue'
import StudentRequestStay from '@/views/admin/StudentRequestStay.vue'
import StudentList from '@/views/admin/StudentList.vue'
import Policy from '@/views/user/Policy.vue'
import Register from '@/views/user/Register.vue'
import Login from '@/views/Login.vue'
import Profile from '@/views/user/Profile.vue'
import HistoryPayments from '@/views/user/HistoryPayments.vue'
import HistoryLeaves from '@/views/user/HistoryLeaves.vue'
import HistoryStays from '@/views/user/HistoryStays.vue'
import DetailsStay from '@/views/user/DetailsStay.vue'
import ReportPayment from '@/views/admin/ReportPayment.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/admin',
      name: 'admin',
      component: AdminLayouts,
      redirect: { name: 'dashboard' },
      meta: { title: 'Admin' },
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: Dashboard,
          meta: { title: 'Admin Dashboard' },
        },
        {
          path: 'building-list',
          name: 'building-list',
          component: BuildingList,
          meta: { title: 'Admin Build List' },
        },
        {
          path: 'building-detail/:id',
          name: 'building-detail',
          component: BuildingDetails,
          meta: { title: 'Admin Build Details' },
        },
        {
          path: 'room-list',
          name: 'room-list',
          component: RoomList,
          meta: { title: 'Admin Room List' },
        },
        {
          path: 'room-assign/:id',
          name: 'room-assign',
          component: AssignStudent,
          meta: { title: 'Admin Assign Student to Room' },
        },
        {
          path: 'staff-list',
          name: 'staff-list',
          component: Staff,
          meta: { title: 'Admin | Staff List' },
        },
        {
          path: 'announcement-list',
          name: 'announcement-list',
          component: Announcement,
          meta: { title: 'Admin | Announcement' },
        },
        {
          path: 'staff-view/:id',
          name: 'staff-view',
          component: StaffView,
          meta: { title: 'Admin | Staff View' },
        },
        {
          path: 'payment-list',
          name: 'payment-list',
          component: PaymentList,
          meta: { title: 'Admin | Payment List' },
        },
        {
          path: 'leave-request',
          name: 'leave-request',
          component: LeaveRequest,
        },
        {
          path: 'student-request-stays',
          name: 'student-request-stays',
          component: StudentRequestStay,
        },
        {
          path: 'student-lists',
          name: 'student-lists',
          component: StudentList,
        },
        {
          path: 'students-profile/:id',
          name: 'students-profile',
          component: StudentProfile,
        },
        {
          path: 'report-paymenteds',
          name: 'report-paymenteds',
          component: ReportPayment,
        },
      ],
    },
    // Student -----------------
    {
      path: '/student-register',
      name: 'student-register',
      component: Register,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },

    {
      path: '/',
      name: 'users',
      component: StudentLayouts,
      children: [
        {
          path: '',
          name: 'student-home',
          component: Home,
        },

        {
          path: 'student-policy',
          name: 'student-policy',
          component: Policy,
        },
        {
          path: 'student-profile',
          name: 'student-profile',
          component: Profile,
        },
        {
          path: 'history-payment',
          name: 'history-payment',
          component: HistoryPayments,
        },
        {
          path: 'history-leave',
          name: 'history-leave',
          component: HistoryLeaves,
        },
        {
          path: 'history-stay',
          name: 'history-stay',
          component: HistoryStays,
        },
        {
          path: 'details-stay/:id',
          name: 'details-stay',
          component: DetailsStay,
        },
      ],
    },

    // ... other routes
    {
      path: '/:pathMatch(.*)*', // Catch-all route for 404s
      name: 'NotFound',
      component: NotFound,
    },
  ],
})
router.beforeEach((to, from, next) => {
  // // check Dark Mode ---------------------
  // const isDark =
  //   localStorage.theme === 'dark' ||
  //   (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)

  // document.documentElement.classList.toggle('dark', isDark)
  useThemeStore().applyTheme()
  // End Check Dark Mode ------------------

  next() // Proceed to the next route
})

export default router
