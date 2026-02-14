<script setup>
const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
  value: { type: String, default: '' }
})

const emit = defineEmits(['close', 'confirm', 'update:value'])

const onBackdrop = (e) => {
  if (e.target === e.currentTarget) emit('close')
}
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="modal-backdrop" @click="onBackdrop">
      <div class="modal">
        <div class="modal-head">
          <h3 class="modal-title">{{ title }}</h3>
          <button class="icon-btn" type="button" @click="$emit('close')">✕</button>
        </div>

        <textarea
          class="textarea"
          :value="value"
          @input="$emit('update:value', $event.target.value)"
          rows="5"
        />

        <div class="modal-actions">
          <button class="btn secondary" type="button" @click="$emit('close')">
            Закрыть
          </button>
          <button class="btn" type="button" @click="$emit('confirm')">
            Подтвердить
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>