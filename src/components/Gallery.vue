<template>
  <ul class="gallery list-unstyled">
    <li
      v-for="photo in photos"
      :key="photo.id"
      class="gallery-item"
    >
      <button
        type="button"
        class="gallery-button content-cover"
        v-on:click="modalLightboxState.set({
          'isOpen': !$modalLightboxState.isOpen,
          'idPhotoSelected': photo.id,
          'slides': photos})"
        :title="`Ouvrir ${photo.title} dans le diaporama`"
      >
        <picture class="gallery-picture">
          <source
            :srcset="`${apiRoute}/assets/${photo.id}?key=400-webp 400w, ${apiRoute}/assets/${photo.id}?key=600-webp 600w, ${apiRoute}/assets/${photo.id}?key=850-webp 850w, ${apiRoute}/assets/${photo.id}?key=1100-webp 1100w`"
            sizes="(max-width: 800px) 100vw, 768px"
            type="image/webp"
          />
          <source
            :srcset="`${apiRoute}/assets/${photo.id}?key=400-jpg 400w, ${apiRoute}/assets/${photo.id}?key=600-jpg 600w, ${apiRoute}/assets/${photo.id}?key=850-jpg 850w, ${apiRoute}/assets/${photo.id}?key=1100-jpg 1100w`"
            sizes="(max-width: 800px) 100vw, 768px"
            type="image/jpg"
          />
          <img
            :src="`${apiRoute}/assets/${photo.id}?key=400-jpg`"
            :width="photo.width ? photo.width : undefined"
            :height="photo.height ? photo.height : undefined"
            :alt="photo.title"
          />
        </picture>
      </button>
    </li>
  </ul>


</template>

<script setup lang="ts">
import {  modalLightboxState } from '@/components/stores/modalStore'
import { useStore } from '@nanostores/vue'

import type { DirectusFile } from '@/types/my-collections'

defineProps<{
  /** Tableau des photos à afficher */
  photos: DirectusFile[]
}>()

const $modalLightboxState = useStore(modalLightboxState)

/** Url de l'api */
const apiRoute = import.meta.env.PUBLIC_DIRECTUS_URL
</script>

<style>
@import '@styles/components/gallery.css';
@import '@styles/components/modal-lightbox.css';
</style>
