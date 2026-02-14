<script setup>
import { ref, watch } from 'vue'
import { usePostsStore } from '../stores/posts'
import CommentList from './CommentList.vue'
import EditModal from './EditModal.vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const postsStore = usePostsStore()

const isEditOpen = ref(false)
const draftText = ref(props.post.title)

watch(
  () => props.post.title,
  (val) => {
    if (!isEditOpen.value) draftText.value = val
  }
)

const openEdit = () => {
  draftText.value = props.post.title
  isEditOpen.value = true
}

const closeEdit = () => {
  isEditOpen.value = false
}

const confirmEdit = () => {
  postsStore.updatePost(props.post.id, draftText.value)
  isEditOpen.value = false
}
</script>

<template>
  <div class="post-card">
    <div class="post-text">{{ post.title }}</div>

    <div class="post-actions">
      <button class="btn" type="button" @click="postsStore.toggleComments(post.id)">
        Комментарии ({{ post.comments.length }})
      </button>

      <button class="btn secondary" type="button" @click="openEdit">
        Изменить
      </button>

      <button class="btn danger" type="button" @click="postsStore.deletePost(post.id)">
        Удалить
      </button>
    </div>

    <CommentList v-if="post.isShow" :post="post" />

    <EditModal
      :open="isEditOpen"
      title="Редактировать пост"
      :value="draftText"
      @update:value="draftText = $event"
      @close="closeEdit"
      @confirm="confirmEdit"
    />
  </div>
</template>