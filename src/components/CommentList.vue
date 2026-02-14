<script setup>
import { usePostsStore } from '../stores/posts'
import AddComment from './AddComment.vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const postsStore = usePostsStore()
</script>

<template>
  <div class="comments">
    <div v-for="c in post.comments" :key="c.id" class="comment">
      <span>{{ c.text }}</span>
      <button
        class="link danger"
        type="button"
        @click="postsStore.deleteComment(post.id, c.id)"
      >
        удалить
      </button>
    </div>

    <AddComment :post-id="post.id" />
  </div>
</template>