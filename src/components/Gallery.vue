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
        v-on:click="state.isModalOpen = !state.isModalOpen"
      >
        <picture class="gallery-picture">
          <img :src="`${apiRoute}/assets/${photo.id}`" :alt="photo.title"/>
        </picture>
      </button>
    </li>
  </ul>

  <Teleport to="body">
    <Modal
      v-if="state.isModalOpen"
      v-on:close-modal="state.isModalOpen = false, state.indexPhotoSelected = undefined"
      class="modal-lightbox"
    >
      <template v-slot:header>
        <h1 class="title-4">
          Diaporama
        </h1>
      </template>
      <Carousel
        :slides="photos"
        :defaultSlideIndex="state.indexPhotoSelected"
      >
        <template v-slot:default="{ index }">
          <figure class="gallery-figure">
            <picture class="gallery-picture">
              <img :src="`${apiRoute}/assets/${photos[index].id}`" :alt="photos[index].title"/>
            </picture>
            <figcaption class="figcation gallery-figcation text-center text-large">
              {{ photos[index].title }}
            </figcaption>
          </figure>
        </template>
        <template v-slot:thumbnail="{ index }">
          <img :src="`${apiRoute}/assets/${photos[index].id}?width=150&height=150`" :alt="photos[index].title"/>
        </template>
      </Carousel>
    </Modal>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import Modal from '@/components/Modal.vue'
import Carousel from '@/components/Carousel.vue'

import type { DirectusFile } from '@/types/my-collections'

defineProps<{
  /** Tableau des photos à afficher */
  photos: DirectusFile[]
}>()

const state = reactive({
  isModalOpen: false,
  indexPhotoSelected: undefined
})

/** Url de l'api */
const apiRoute = import.meta.env.PUBLIC_DIRECTUS_URL
</script>

<style>
@import '@styles/components/gallery.css';
@import '@styles/components/modal-lightbox.css';
</style>
