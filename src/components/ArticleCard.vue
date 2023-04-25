<template>
  <article class="post-article">
    <!-- Header -->
    <div class="post-header layout-grid-wrapper-article">
      <h2 class="post-title">
        {{ article.title }}
      </h2>
      <p class="post-infos">
        Catégorie <a :href="`/categories/${article.category.slug}`">{{ article.category.name }}</a> | <time>{{ articleDate }}</time>
      </p>
    </div>

    <!-- Content -->
    <div class="post-content layout-grid-wrapper-article">
      <YouTubeIframe
        v-if="article.category.slug === 'videos' && article.video_hash"
        :hash="article.video_hash"
      />
      <Gallery
        v-if="article.category.slug === 'gallery' && gallery"
        :photos="gallery"
      />
      <div
        v-if="article.content"
        v-html="article.content"
      />
    </div>

    <!-- Footer -->
    <div
      v-if="tags"
      class="post-footer layout-grid-wrapper-article"
    >
      <ul class="post-tag-list">
        <li
          v-for="tag in tags"
          :key="tag.id"
        >
          <a :href="`/tags/${tag.slug}`">{{ tag.name }}</a>
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDateText } from '@/utils/useDateFormat'

import Gallery from '@/components/Gallery.vue'
import YouTubeIframe from '@/components/YouTubeIframe.vue'

import type { ArticleList } from '@/types/my-collections'

const props = defineProps<{
  article: ArticleList
}>()

/** Formattage de la date */
const articleDate = computed(() => {
  return props.article.date_updated
    ? useDateText(props.article.date_updated)
    : useDateText(props.article.date_created)
})

/** Array de tags clean */
const tags = computed(() => {
  return props.article.tags?.map((tag) => tag.tags_id)
})

/** Array de medias clean */
const gallery = computed(() => {
  return props.article.photo_gallery?.map((photo) => photo.directus_files_id)
})


</script>

<style>
@import '@styles/components/article-card.css';
</style>
