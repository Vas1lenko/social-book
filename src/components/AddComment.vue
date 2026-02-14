<script setup>
import { ref } from 'vue'
import { usePostsStore } from '../stores/posts'

const props = defineProps({
  postId: { type: Number, required: true }
})

const postsStore = usePostsStore()
const text = ref('')

const onAdd = () => {
  postsStore.addComment(props.postId, text.value)
  text.value = ''
}
</script>

<template>
  <form class="add-comment" @submit.prevent="onAdd">
    <input v-model="text" class="input" type="text" placeholder="Комментарий..." />
    <button class="btn" type="submit">+</button>
  </form>
</template>