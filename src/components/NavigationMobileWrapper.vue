<template>
  <nav
    class="navigation-mobile"
    role="navigation"
    aria-label="Navigation principale"
  >
    <!-- Mobile navigation -->
    <button
      type="button"
      class="button-secondary navigation-button"
      v-on:click="state.isModalOpen = !state.isModalOpen"
    >
      <span>menu</span>
      <svg class="icon menu-icon" width="25" height="30" viewBox="0 0 25 30" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" width="26" height="5" rx="1" transform="rotate(90 25 0)"></rect>
        <rect x="15" width="30" height="5" rx="1" transform="rotate(90 15 0)"></rect>
        <rect x="5" width="27" height="5" rx="1" transform="rotate(90 5 0)"></rect>
      </svg>
    </button>

    <Teleport to="body">
      <Modal
        v-if="state.isModalOpen"
        v-on:close-modal="state.isModalOpen = false"
        class="modal-menu"
      >
        <template v-slot:header>
          <h1>
            Menu
          </h1>
        </template>
        <slot />
      </Modal>
    </Teleport>

    <!-- Menu desktop -->
    <slot />

  </nav>
</template>

<script setup lang="ts">
import Modal from '@/components/Modal.vue';

import { reactive } from 'vue';

const state = reactive({
  isModalOpen: false
})

</script>

<style>
@import '@styles/components/navigation-mobile-wrapper.css';
</style>
