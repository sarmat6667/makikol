import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useCoursesStore } from './stores/courses'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

const coursesStore = useCoursesStore()
coursesStore.loadCourses()

app.mount('#app')