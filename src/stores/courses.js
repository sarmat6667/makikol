import { defineStore } from 'pinia'

export const useCoursesStore = defineStore('courses', {
  state: () => ({
    courses: []
  }),

  actions: {
    loadCourses() {
      const saved = localStorage.getItem('courses')
      if (saved) {
        this.courses = JSON.parse(saved)
      } else {
        this.courses = [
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
        this.saveCourses()
      }
    },

    saveCourses() {
      localStorage.setItem('courses', JSON.stringify(this.courses))
    },

    addCourse(course) {
      const newId = this.courses.length > 0 ? Math.max(...this.courses.map(c => c.id)) + 1 : 1
      this.courses.push({ ...course, id: newId, status: 'enrolling' })
      this.saveCourses()
    },

    updateCourse(course) {
      const index = this.courses.findIndex(c => c.id === course.id)
      if (index !== -1) {
        this.courses[index] = course
        this.saveCourses()
      }
    },

    changeStatus(id) {
      const course = this.courses.find(c => c.id === id)
      if (course) {
        if (course.status === 'enrolling') {
          course.status = 'ongoing'
        } else if (course.status === 'ongoing') {
          course.status = 'completed'
        } else {
          course.status = 'enrolling'
        }
        this.saveCourses()
      }
    }
  }
})