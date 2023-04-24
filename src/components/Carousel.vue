<template>
  <div
    :id="`carousel-${uid}`"
    class="carousel"
  >

    <!-- Controls -->
    <div
      v-if="slides.length > 1"
      class="carousel-arrow-controls"
    >
      <button
        type="button"
        class="button-primary button-square button-small carousel-control carousel-button-prev"
        v-on:click="goToPreviousSlide()"
      >
        <span class="visually-hidden">
          Image précédente
        </span>
        <IconChevron
          width="32"
          height="32"
        />
      </button>
      <button
        type="button"
        class="button-primary button-square button-small carousel-control carousel-button-next"
        v-on:click="goToNextSlide()"
      >
        <span class="visually-hidden">
          Image suivante
        </span>
        <IconChevron
          class="rotate-180"
          width="32"
          height="32"
        />
      </button>
    </div>

    <div
      v-if="$slots.thumbnail"
      class="carousel-control hide-scrollbar"
      role="tablist"
    >
      <button
        v-for="(slide, index) in slides"
        :id="`control-tab-${uid}-${slide.id}`"
        :key="`control-tab-${uid}-${slide.id}`"
        class="content-cover"
        type="button"
        role="tab"
        :aria-controls="`slide-${uid}-${slide.id}`"
        :aria-selected="index === currentSlideIndex"
        :tabindex="currentSlideIndex === index ? 0 : -1"
        v-on:click="setCurrentSlideIndex(index)"
        v-on:focus="setCurrentSlideIndex(index)"
        v-on:keydown.left.prevent="goToPreviousSlide('focus')"
        v-on:keydown.right.prevent="goToNextSlide('focus')"
        v-on:keydown.home.prevent="focusTabIndex(0)"
        v-on:keydown.end.prevent="focusTabIndex(slides.length - 1)"
      >
        <slot
          name="thumbnail"
          :index="index"
        />
      </button>
    </div>
    <!-- !Controls -->

    <!-- Slides -->
    <div class="-carousel-content">
      <TransitionGroup
        :name="currentCarouselTransition"
      >
        <div
          v-for="(slide, index) in slides"
          v-show="index === currentSlideIndex"
          :id="`slide-${uid}-${slide.id}`"
          :key="`slide-${uid}-${slide.id}`"
          class="carousel-slide content-cover"
          :tabindex="$slots.thumbnail && index === currentSlideIndex ? 0 : -1"
          :role="$slots.thumbnail ? 'tabpanel' : undefined"
        >
          <slot
            name="default"
            :index="index"
          >
            {{ `slide numéro ${index}` }}
          </slot>
        </div>
      </TransitionGroup>
    </div>
    <!-- !Slides -->
  </div>
</template>

<script setup lang="ts">
import { v4 as uuidv4 } from 'uuid'
import { ref, onBeforeMount, useSlots, watch } from 'vue'
import { useIsScrollableInline, useMaintainScrollVisibilityInline } from '@/utils/useElementOverflow'

import IconChevron from '@/components/icons/IconChevron.vue'

import type { DirectusFile } from '@/types/my-collections'

const props = defineProps<{
  /** Array of the pictures to show */
  slides: DirectusFile[]
  /** Index of the slide active by default */
  defaultSlideIndex?: number
}>()

/** Animation between slides */
const currentCarouselTransition = ref<'slidein-left' | 'slidein-right'>('slidein-left')

/** Index of the slide currently displayed */
const currentSlideIndex = ref(0)

onBeforeMount(() => {
  /** If defaultSlideIndex prop exist, init default slide display */
  const slideIndex = props.defaultSlideIndex

  if (slideIndex) {
    setCurrentSlideIndex(slideIndex)
  }
})

/** Unique id for binding */
const uid = uuidv4()

/** Get the slots to check which is on */
const slots = useSlots()

/** Set the index of the slide currently displayed  */
function setCurrentSlideIndex(index: number) {
  if (index !== currentSlideIndex.value) {
    if (slots.thumbnail) {
      scrollThumbnails(index)
    }

    /** Set the new slide value */
    currentSlideIndex.value = index
  }
}

/** Find previous slide index and call setCurrentSlideIndex or focusTabIndex */
function goToPreviousSlide(action?: 'focus' | null) {
  const prevTabIndex = currentSlideIndex.value === 0
    ? props.slides.length - 1
    : currentSlideIndex.value as number - 1

  switch (action) {
    case 'focus':
      focusTabIndex(prevTabIndex)
      break
    default:
      setCurrentSlideIndex(prevTabIndex)
      break
  }
}

/** Find next tab index and call setCurrentSlideIndex or focusTabIndex */
function goToNextSlide(action?: 'focus' | null) {
  const nextTabIndex = currentSlideIndex.value === props.slides.length - 1
    ? 0
    : currentSlideIndex.value as number + 1

  switch (action) {
    case 'focus':
      focusTabIndex(nextTabIndex)
      break
    default:
      setCurrentSlideIndex(nextTabIndex)
      break
  }
}

/** Set focus to tab button at `index` */
function focusTabIndex(index: number) {
  const tabElement = document.querySelector<HTMLElement>(`#control-tab-${uid}-${props.slides[index].id}`)

  if (tabElement) {
    tabElement.focus()
  }
}

/** Handle auto scroll in tablist to always display selected tab */
function scrollThumbnails(index: number) {
  const tablistElem = document.querySelector(`#carousel-${uid} [role="tablist"]`) as HTMLElement
  const tabElem = document.querySelector(`#control-tab-${uid}-${props.slides[index].id}`) as HTMLElement

  /** If inline scroll exists, try to scroll to the thumbnail */
  if (useIsScrollableInline(tablistElem)) {
    useMaintainScrollVisibilityInline(tabElem, tablistElem);
  }
}

/** Watch slide index to set right animation */
watch(currentSlideIndex, (newValue, oldValue) => {
    /** Use right transition */
    if(oldValue !== undefined) {
      if (
        (
          newValue > oldValue
          && !(oldValue === 0 && newValue === (props.slides.length - 1))
        )
        || (oldValue === (props.slides.length - 1) && newValue === 0)
      ) {
        currentCarouselTransition.value = 'slidein-right'
      } else if (
        newValue < oldValue
        || (oldValue === 0 && newValue === (props.slides.length - 1))
      ) {
        currentCarouselTransition.value = 'slidein-left'
      }
    }
}, { immediate: true })
</script>

<style>
@import '@styles/components/carousel.css';
</style>
