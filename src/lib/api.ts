import dotenv from 'dotenv'

type GraphQlData = {
  [key: string]: any,
  [index: number]: never
}

interface GraphQlResponse<T extends GraphQlData> {
  data: T
  errors?: Array<{ message: string }>
}

dotenv.config()
const API_URL = process.env.WP_URL as string


async function fetchAPI<T extends GraphQlData>(query: string, variables = {}): Promise<T> {
  const headers = { 'Content-Type': 'application/json' }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  if (json.errors) {
    console.log(json.errors);
    throw new Error('Failed to fetch API')
  }

  return json.data
}


export async function getAllPagesWithSlugs() {
  const data = await fetchAPI(`
  {
    pages(first: 10000) {
      edges {
        node {
          slug
        }
      }
    }
  }
  `)

  return data?.pages
}

/**
 * Get page content from slug
 * @param slug : wordpress slug
 * @returns
 */
export async function getPageBySlug(slug: string) {
  const data = await fetchAPI(`
  {
    page(id: "${slug}", idType: URI) {
      title
      content
    }
  }
  `)

  return data?.page
}
