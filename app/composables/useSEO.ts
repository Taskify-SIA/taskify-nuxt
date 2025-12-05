/**
 * Composable for managing SEO meta tags in Nuxt 4
 */
export const useSEO = () => {
  /**
   * Set SEO meta tags dynamically
   * @param title - Page title
   * @param description - Page description
   * @param image - OG image URL
   * @param url - Page URL
   */
  const setSEOMeta = (
    title: string,
    description: string,
    image?: string,
    url?: string
  ) => {
    const runtimeConfig = useRuntimeConfig()
    const siteUrl = runtimeConfig.public.siteUrl || 'https://taskify-opensource.vercel.app/'
    const defaultImage = runtimeConfig.public.ogImage || `${siteUrl}/images/og-image.jpg`
    
    const pageTitle = title ? `${title} | Taskify` : 'Taskify - Premium Task Management'
    const pageDescription = description || 'Platform manajemen tugas yang dirancang untuk tim visioner'
    const imageUrl = image || defaultImage
    const pageUrl = url || siteUrl

    useHead({
      title: pageTitle,
      meta: [
        { name: 'description', content: pageDescription },
        
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: pageUrl.toString() },
        { property: 'og:title', content: pageTitle },
        { property: 'og:description', content: pageDescription },
        { property: 'og:image', content: imageUrl.toString() },
        { property: 'og:locale', content: 'id_ID' },
        
        // Twitter
        { property: 'twitter:card', content: 'summary_large_image' },
        { property: 'twitter:url', content: pageUrl.toString() },
        { property: 'twitter:title', content: pageTitle },
        { property: 'twitter:description', content: pageDescription },
        { property: 'twitter:image', content: imageUrl.toString() },
        
        // Facebook
        { property: 'fb:app_id', content: (runtimeConfig.public.facebookAppId || '1234567890').toString() }
      ]
    })
  }

  return {
    setSEOMeta
  }
}