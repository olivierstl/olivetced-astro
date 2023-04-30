<template>
  <button
    type="button"
    class="button-theme button-small button-link-neutral"
    v-on:click="switchTheme"
  >
    <IconDark class="icon-dark" width="16" height="16" />
    <IconLight class="icon-light" width="16" height="16" />
    Changer de theme
  </button>
</template>

<script setup lang="ts">
import { onBeforeMount } from 'vue'
import { setTheme } from '@/utils/useTheme'

import IconDark from '@/components/icons/IconDark.vue'
import IconLight from '@/components/icons/IconLight.vue'

function switchTheme() {
  localStorage.getItem('theme') === 'theme-dark'
    ? setTheme('theme-light')
    : setTheme('theme-dark')
}

onBeforeMount(() => {
  /** Récupération du theme enregistré */
  const theme = localStorage.getItem('theme') as 'theme-light' | 'theme-dark' | null

  // Si pas de theme enregistré, on enregistre celui du navigateur
  if (!theme) {
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? setTheme('theme-dark')
      : setTheme('theme-light')
  } else {
    setTheme(theme)
  }
})
</script>

<style>
@import '@/assets/styles/components/button-theme.css';
</style>
