<script setup>
import { ref } from 'vue'
import { usePostsStore } from './stores/posts'
import PostCard from './components/PostCard.vue'

const postsStore = usePostsStore()
const newPostText = ref('')

const onAddPost = () => {
  postsStore.addPost(newPostText.value)
  newPostText.value = ''
}
</script>

<template>
  <div class="page">
    <div class="container">
      <h1 class="title">Social Book</h1>

      <form class="new-post" @submit.prevent="onAddPost">
        <input
          v-model="newPostText"
          class="input"
          type="text"
          placeholder="Введите текст поста..."
        />
        <button class="btn" type="submit">Добавить</button>
      </form>

      <div class="posts">
        <PostCard
          v-for="post in postsStore.posts"
          :key="post.id"
          :post="post"
        />
      </div>
    </div>
  </div>
</template>