import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([
    {
      id: 1,
      title: 'Сегодня было замечательное предложение...',
      comments: [
        { id: 1, text: 'Самый яркий комментарий' },
        { id: 2, text: 'Бессмысленный комментарий' }
      ],
      isShow: false
    }
  ])

  const addPost = (title) => {
    if (!title?.trim()) return
    posts.value.push({
      id: Date.now(),
      title: title.trim(),
      comments: [],
      isShow: false
    })
  }

  const deletePost = (id) => {
    posts.value = posts.value.filter(p => p.id !== id)
  }

  const updatePost = (id, newText) => {
    if (!newText?.trim()) return
    const post = posts.value.find(p => p.id === id)
    if (post) post.title = newText.trim()
  }

  const toggleComments = (id) => {
    const post = posts.value.find(p => p.id === id)
    if (post) post.isShow = !post.isShow
  }

  const addComment = (postId, text) => {
    if (!text?.trim()) return
    const post = posts.value.find(p => p.id === postId)
    if (!post) return
    post.comments.push({ id: Date.now(), text: text.trim() })
  }

  const deleteComment = (postId, commentId) => {
    const post = posts.value.find(p => p.id === postId)
    if (!post) return
    post.comments = post.comments.filter(c => c.id !== commentId)
  }

  return {
    posts,
    addPost,
    deletePost,
    updatePost,
    toggleComments,
    addComment,
    deleteComment
  }
})