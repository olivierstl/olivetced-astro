<template>
  <div class="youtube-iframe">
    <button
      v-show="!showVideo"
      type="button"
      class="video-button"
      v-on:click="displayVideo"
    >
      <span class="video-button-image-container content-cover">
        <img
          :src="`https://img.youtube.com/vi/${hash}/sddefault.jpg`"
          alt=""
        />
        <span
          class="video-button-arrow"
          aria-hidden="true"
        >
          ▶
        </span>
      </span>
      <span class="visually-hidden">Afficher la video "{{ title }}"</span>
    </button>
    <iframe
      v-if="showVideo"
      ref="iframe"
      width="560"
      height="315"
      :src="`https://www.youtube-nocookie.com/embed/${hash}?autoplay=1`"
      title="YouTube video player"
      tabindex="0"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    >
    </iframe>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'

defineProps<{
  hash: string,
  title: string
}>()

const showVideo = ref(false)
const iframe = ref<HTMLIFrameElement | null>(null)

async function displayVideo() {
  showVideo.value = !showVideo.value

  await nextTick()

  iframe.value && iframe.value.focus()
}
</script>

<style>
@import '@/assets/styles/components/youtube-iframe.css';
</style>
