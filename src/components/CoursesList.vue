<template>
  <div>
    <button @click="$router.push('/add')" style="margin-bottom: 20px; padding: 10px; background: green; color: white; border: none; cursor: pointer;">
      ➕ Добавить курс
    </button>

    <div v-for="course in courses" :key="course.id" style="border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; background: white; border-radius: 8px;">
      <h3>{{ course.title }}</h3>
      <p><strong>Преподаватель:</strong> {{ course.teacher }}</p>
      <p><strong>Дата:</strong> {{ course.startDate }}</p>
      <p><strong>Мест:</strong> {{ course.seats }}</p>
      <p><strong>Формат:</strong> {{ course.format }}</p>
      <p><strong>Описание:</strong> {{ course.description }}</p>
      
      <p>
        <strong>Статус:</strong> 
        <span @click="store.changeStatus(course.id)" style="cursor: pointer; padding: 5px 10px; background: #3498db; color: white; border-radius: 5px; display: inline-block;">
          {{ getStatusText(course.status) }}
        </span>
        <span style="font-size: 12px; margin-left: 10px;">(кликни чтобы изменить)</span>
      </p>
      
      <button @click="editCourse(course.id)" style="padding: 8px 15px; background: orange; color: white; border: none; cursor: pointer; margin-top: 10px;">
         Редактировать
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCoursesStore } from '../stores/courses'
import { useRouter } from 'vue-router'

const store = useCoursesStore()
const router = useRouter()
const courses = store.courses

function getStatusText(status) {
  if (status === 'enrolling') return ' идет набор'
  if (status === 'ongoing') return ' обучение началось'
  return ' завершен'
}

function editCourse(id) {
  router.push(`/edit/${id}`)
}
</script>