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
      >
        <picture class="gallery-picture">
            <img
              :src="`${apiRoute}/assets/${photo.id}?key=400-webp`"
              :srcset="`${apiRoute}/assets/${photo.id}?key=600-webp 600w, ${apiRoute}/assets/${photo.id}?key=850-webp 850w, ${apiRoute}/assets/${photo.id}?key=1100-webp 1100w`"
              sizes="(max-width: 800px) 100vw, 768px"
              :alt="photo.title"
            />
        </picture>
      </button>
    </li>
  </ul>


  <!-- <Modal
    v-if="state.isModalOpen"
    v-on:close-modal="state.isModalOpen = false, state.idPhotoSelected = ''"
    class="modal-lightbox"
  >
    <template v-slot:header>
      <h1 class="title-4">
        Diaporama
      </h1>
    </template>
    <Carousel
      :slides="photos"
      :defaultSlideId="state.idPhotoSelected"
    >
      <template v-slot:default="{ id, title }">
        <figure class="gallery-figure">
          <picture class="gallery-picture">
            <img :src="`${apiRoute}/assets/${id}`" :alt="title"/>
          </picture>
          <figcaption class="figcation gallery-figcation text-center text-large">
            {{ title }}
          </figcaption>
        </figure>
      </template>
      <template v-slot:thumbnail="{ id, title }">
        <img :src="`${apiRoute}/assets/${id}?width=150&height=150`" :alt="title"/>
      </template>
    </Carousel>
  </Modal> -->
</template>

<script setup lang="ts">
// import { reactive } from 'vue'
// import Modal from '@/components/Modal.vue'
// import Carousel from '@/components/Carousel.vue'
import {  modalLightboxState } from '@/components/stores/modalStore'
import { useStore } from '@nanostores/vue'

import type { DirectusFile } from '@/types/my-collections'

defineProps<{
  /** Tableau des photos à afficher */
  photos: DirectusFile[]
}>()

const $modalLightboxState = useStore(modalLightboxState)

// const state = reactive({
//   isModalOpen: false,
//   idPhotoSelected: ''
// })

/** Url de l'api */
const apiRoute = import.meta.env.PUBLIC_DIRECTUS_URL
</script>

<style>
@import '@styles/components/gallery.css';
@import '@styles/components/modal-lightbox.css';
</style>
