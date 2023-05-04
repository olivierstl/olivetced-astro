<template>
  <button
    type="button"
    class="button-primary button-menu-mobile"
    v-on:click="isModalMenuOpen.set(!$isModalMenuOpen)"
  >
    <span>menu</span>
    <svg class="icon menu-icon" width="25" height="30" viewBox="0 0 25 30" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" width="26" height="5" rx="1" transform="rotate(90 25 0)"></rect>
      <rect x="15" width="30" height="5" rx="1" transform="rotate(90 15 0)"></rect>
      <rect x="5" width="27" height="5" rx="1" transform="rotate(90 5 0)"></rect>
    </svg>
  </button>
</template>

<script setup lang="ts">
import { isModalMenuOpen } from '@/components/stores/modalStore'
import { useStore } from '@nanostores/vue'

const $isModalMenuOpen = useStore(isModalMenuOpen)
</script>

<style>
@import '@styles/components/button-menu-mobile.css';
</style>
