<template>
  <!-- Modale de menu -->
  <Transition name="slide-in-right">
    <Modal
      v-if="$isModalMenuOpen"
      v-on:close-modal="isModalMenuOpen.set(false)"
      class="modal-menu"
    >
      <template v-slot:header>
        <h1 class="title-3 visually-hidden">
          Menu
        </h1>
      </template>
      <slot />
    </Modal>
  </Transition>

  <!-- Modale de diaporama -->
  <Modal
    v-if="$modalLightboxState.isOpen"
    v-on:close-modal="modalLightboxState.set({
      'isOpen': false,
      'idPhotoSelected': '',
      'slides': []})"
    class="modal-lightbox"
  >
    <template v-slot:header>
      <h1 class="title-4">
        Diaporama
      </h1>
    </template>
    <Carousel
      :slides="$modalLightboxState.slides"
      :defaultSlideId="$modalLightboxState.idPhotoSelected"
    >
      <template v-slot:default="{ id, title, height, width }">
        <figure class="gallery-figure">
          <picture class="gallery-picture">
            <source
              :srcset="`${apiRoute}/assets/${id}?key=400-jpg 400w, ${apiRoute}/assets/${id}?key=600-jpg 600w, ${apiRoute}/assets/${id}?key=850-jpg 850w, ${apiRoute}/assets/${id}?key=1100-jpg 1100w, ${apiRoute}/assets/${id}?key=1500-jpg 1500w ${apiRoute}/assets/${id}?key=2000-jpg 2000w`"
              type="image/jpg"
            />
            <source
              :srcset="`${apiRoute}/assets/${id}?key=400-webp 400w, ${apiRoute}/assets/${id}?key=600-webp 600w, ${apiRoute}/assets/${id}?key=850-webp 850w, ${apiRoute}/assets/${id}?key=1100-webp 1100w, ${apiRoute}/assets/${id}?key=1500-webp 1500w ${apiRoute}/assets/${id}?key=2000-webp 2000w`"
              type="image/webp"
            />
            <img
              :src="`${apiRoute}/assets/${id}?key=400-webp`"
              :width="width ? width : undefined"
              :height="height ? height : undefined"
              :alt="title"
            />
          </picture>
          <figcaption class="figcation gallery-figcation text-center text-large">
            {{ title }}
          </figcaption>
        </figure>
      </template>
      <template v-slot:thumbnail="{ id, title }">
        <img
          :src="`${apiRoute}/assets/${id}?key=thumbnail-jpg`"
          :srcset="`${apiRoute}/assets/${id}?key=thumbnailx2-jpg 200w`"
          width="100"
          heigh="100"
          :alt="title"
        />
      </template>
    </Carousel>
  </Modal>
</template>

<script setup lang="ts">
import Modal from '@/components/Modal.vue'
import Carousel from '@/components/Carousel.vue'

import { isModalMenuOpen, modalLightboxState } from '@/components/stores/modalStore'
import { useStore } from '@nanostores/vue'

const $isModalMenuOpen = useStore(isModalMenuOpen)
const $modalLightboxState = useStore(modalLightboxState)

/** Url de l'api */
const apiRoute = import.meta.env.PUBLIC_DIRECTUS_URL
</script>

<style>
@import '@styles/components/modal-menu.css';
@import '@styles/components/modal-lightbox.css';
</style>
