import { defineStore } from 'pinia'

export const useCoursesStore = defineStore('courses', {
  state: () => ({
    courses: [
      {
        id: 1,
        title: 'JavaScript Основы',
        teacher: 'Иван Петров',
        startDate: '2026-05-10',
        seats: 25,
        format: 'онлайн',
        description: 'Изучаем JavaScript с нуля',
        status: 'enrolling'
      },
      {
        id: 2,
        title: 'Vue.js для начинающих',
        teacher: 'Мария Смирнова',
        startDate: '2026-04-20',
        seats: 15,
        format: 'очно',
        description: 'Создаем приложения на Vue',
        status: 'ongoing'
      }
    ]
  }),
  actions: {
    addCourse(course) {
      const newId = this.courses.length + 1
      this.courses.push({ ...course, id: newId, status: 'enrolling' })
    },
    updateCourse(course) {
      const index = this.courses.findIndex(c => c.id === course.id)
      if (index !== -1) {
        this.courses[index] = course
      }
    },
    changeStatus(id) {
      const course = this.courses.find(c => c.id === id)
      if (course.status === 'enrolling') {
        course.status = 'ongoing'
      } else if (course.status === 'ongoing') {
        course.status = 'completed'
      } else {
        course.status = 'enrolling'
      }
    }
  }
})