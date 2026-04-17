import { createRouter, createWebHistory } from 'vue-router'
import CoursesList from '../components/CoursesList.vue'
import CourseForm from '../components/CourseForm.vue'

const routes = [
  { path: '/', component: CoursesList },
  { path: '/add', component: CourseForm },
  { path: '/edit/:id', component: CourseForm }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router