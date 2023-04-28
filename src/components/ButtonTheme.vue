<template>
  <button
    type="button"
    class="button-theme button-small button-ghost-neutral"
    v-on:click="switchTheme"
  >
    Changer de theme
  </button>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { setTheme } from '@/utils/useTheme'

function switchTheme() {
  localStorage.getItem('theme') === 'theme-dark'
    ? setTheme('theme-light')
    : setTheme('theme-dark')
}

onMounted(() => {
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
