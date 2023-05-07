import rss from '@astrojs/rss'
import { getDirectusClient } from '@/utils/directus-toolbox'

// Utilitaires
import { useDateText } from '@/utils/useDateFormat'

// Types
import type { Blogpost } from '@/types/my-collections'

export async function get() {
  const directus = await getDirectusClient()
  const response = await directus.items('articles').readByQuery({
    fields: [
      '*',
      'tags.tags_id.*',
      'category.*',
      'photo_gallery.directus_files_id.*',
      'locations.locations_id.*'
    ],
    filter: {
      status: {
        _in: ['published']
      }
    },
    sort: ['-date_created']
  })

  const posts = response?.data as Blogpost[] | undefined

  return rss({
    title: 'Oliv & Ced',
    description: "Les aventures d'Oliv et Ced en voyage au Japon",
    site: 'https://olivetced.fr',
    items: posts?.map((post) => ({
      title: post.title,
      pubDate: new Date(post.date_created),
      description: post.excerpt ? post.excerpt : '',
      category: post.category.name,
      link: `/blog/post/${post.slug}/`
    })),
    stylesheet: '/rss/styles.xsl',
    customData: `<language>fr-fr</language>`
  })
}
