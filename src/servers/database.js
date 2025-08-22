import { ref } from 'vue'

export const leaves = ref([
  {
    id: 1,
    studentName: 'John Doe',
    studentId: 'STU001',
    major: 'Computer Science',
    year: 'Year 4',
    startDate: '2025-08-20',
    endDate: '2025-08-22',
    reason: 'Sick Leave',
    status: 'Pending',
  },
  {
    id: 2,
    studentName: 'Dara Sok',
    studentId: 'STU002',
    major: 'Finance',
    year: 'Year 3',
    startDate: '2025-09-01',
    endDate: '2025-09-03',
    reason: 'Family Reason',
    status: 'Approved',
  },
])
