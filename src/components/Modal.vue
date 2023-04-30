<template>
  <div
    class="wrapper-modal"
    :class="$attrs.class"
  >
    <div
      ref="dialogRef"
      class="modal"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`modal-title-${uid}`"
    >
      <div class="modal-header">
        <div
          :id="`modal-title-${uid}`"
          class="modal-header-content"
        >
          <slot name="header" />
        </div>
        <button
          class="modal-button-close button-square"
          v-on:click="$emit('close-modal')"
        >
          <IconClose
            width="32"
            height="32"
          />
          <span class="visually-hidden">Fermer</span>
        </button>
      </div>
      <div class="modal-content">
        <slot />
      </div>
      <div
        v-if="$slots.footer"
        class="modal-footer"
      >
        <slot name="footer" />
      </div>
    </div><!-- end modal-->
  </div><!-- end wrapper-->
</template>

<script setup lang="ts">
import { v4 as uuidv4 } from 'uuid'
import { ref, onMounted, onUnmounted } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { useFocusTrap } from '@vueuse/integrations/useFocusTrap'

import IconClose from '@/components/icons/IconClose.vue'

const props = withDefaults(defineProps<{
  /** Add `noscroll` class to `<html>` element */
  lockScroll?: boolean
}>(), {
  lockScroll: true
})

const emit = defineEmits<{
  /** Ask for modal closing */
  (e: 'close-modal'): void
  /** emited when mounted */
  (e: 'has-opened'): void
  /** emited when unmounted */
  (e: 'has-closed'): void
}>()

/** The modal root element */
const dialogRef = ref<HTMLElement | null>(null)

const focusTrapOptions = {
  /** Set immediatly the focus on the first focusable element */
  immediate: true,
  /** Escape key pressed */
  escapeDeactivates: () => {
    emit('close-modal')
    return true
  }
}

const { activate, deactivate } = useFocusTrap(dialogRef, focusTrapOptions)

/** Unique id for aria binding */
const uid = uuidv4()

/** Init clickoutside module, focus-trap and set class on html */
onMounted(() => {
  emit('has-opened')

  if (props.lockScroll) {
    /** Set up no scroll on document */
    const htmlElement = document.querySelector('html')
    htmlElement?.classList.toggle('no-scroll')
    htmlElement?.classList.toggle('modal-backdrop')
  }

  onClickOutside(dialogRef, () => emit('close-modal'))
  activate
})

/** Deactivate focus-trap and remove class on html */
onUnmounted(() => {
  emit('has-closed')

  /** Remove scrollock and backdrop */
  const htmlElement = document.querySelector('html')
  setTimeout(() => {
    htmlElement?.classList.remove('no-scroll')
    htmlElement?.classList.remove('modal-backdrop')
  }, 50);

  deactivate
})
</script>

<style>
@import '@styles/components/modal.css';
</style>
