<template>
  <div style="max-width: 500px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px;">
    <h2>{{ isEdit ? 'Редактировать курс' : 'Новый курс' }}</h2>
    
    <div style="margin-bottom: 15px;">
      <label>Название (3-40 символов):</label><br>
      <input v-model="form.title" type="text" style="width: 100%; padding: 8px;">
      <span style="color: red; font-size: 12px;">{{ errors.title }}</span>
    </div>

    <div style="margin-bottom: 15px;">
      <label>Преподаватель (2-3 слова с большой буквы):</label><br>
      <input v-model="form.teacher" type="text" style="width: 100%; padding: 8px;">
      <span style="color: red; font-size: 12px;">{{ errors.teacher }}</span>
    </div>

    <div style="margin-bottom: 15px;">
      <label>Дата начала:</label><br>
      <input v-model="form.startDate" type="date" style="width: 100%; padding: 8px;">
      <span style="color: red; font-size: 12px;">{{ errors.startDate }}</span>
    </div>

    <div style="margin-bottom: 15px;">
      <label>Количество мест (5-50):</label><br>
      <input v-model.number="form.seats" type="number" style="width: 100%; padding: 8px;">
      <span style="color: red; font-size: 12px;">{{ errors.seats }}</span>
    </div>

    <div style="margin-bottom: 15px;">
      <label>Формат:</label><br>
      <select v-model="form.format" style="width: 100%; padding: 8px;">
        <option value="очно">Очно</option>
        <option value="онлайн">Онлайн</option>
        <option value="смешанно">Смешанно</option>
      </select>
    </div>

    <div style="margin-bottom: 15px;">
      <label>Описание (до 60 символов):</label><br>
      <textarea v-model="form.description" rows="3" style="width: 100%; padding: 8px;"></textarea>
      <span style="color: red; font-size: 12px;">{{ errors.description }}</span>
      <span style="font-size: 12px;">{{ form.description.length }}/60</span>
    </div>

    <div style="display: flex; gap: 10px;">
      <button @click="$router.push('/')" style="padding: 10px 20px; background: gray; color: white; border: none; cursor: pointer;">Отмена</button>
      <button @click="saveCourse" style="padding: 10px 20px; background: blue; color: white; border: none; cursor: pointer;">Сохранить</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCoursesStore } from '../stores/courses'

const route = useRoute()
const router = useRouter()
const store = useCoursesStore()

const isEdit = computed(() => route.params.id ? true : false)
const courseId = computed(() => route.params.id ? Number(route.params.id) : null)

const form = ref({
  title: '',
  teacher: '',
  startDate: '',
  seats: 25,
  format: 'онлайн',
  description: ''
})

const errors = ref({})

function validate() {
  const newErrors = {}
  
  if (form.value.title.length < 3 || form.value.title.length > 40) {
    newErrors.title = 'Название должно быть от 3 до 40 символов'
  }
  
  const words = form.value.teacher.trim().split(' ')
  if (words.length < 2 || words.length > 3) {
    newErrors.teacher = 'Должно быть 2 или 3 слова'
  } else {
    for (let word of words) {
      if (word[0] !== word[0].toUpperCase()) {
        newErrors.teacher = 'Каждое слово должно начинаться с большой буквы'
        break
      }
    }
  }
  
  const today = new Date().toISOString().split('T')[0]
  if (form.value.startDate < today) {
    newErrors.startDate = 'Дата не может быть раньше сегодняшней'
  }
  
  if (form.value.seats < 5 || form.value.seats > 50) {
    newErrors.seats = 'Мест должно быть от 5 до 50'
  }
  
  if (form.value.description.length > 60) {
    newErrors.description = 'Описание не длиннее 60 символов'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

function saveCourse() {
  if (!validate()) return
  
  if (isEdit.value) {
    store.updateCourse({ ...form.value, id: courseId.value })
  } else {
    store.addCourse({ ...form.value })
  }
  router.push('/')
}

onMounted(() => {
  if (isEdit.value) {
    const course = store.courses.find(c => c.id === courseId.value)
    if (course) {
      form.value = { ...course }
    }
  }
})
</script>