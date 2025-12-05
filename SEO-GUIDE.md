# SEO Implementation Guide

This project includes comprehensive SEO support with Open Graph and Facebook meta tags.

## Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
SITE_URL=https://your-domain.com
OG_IMAGE=/images/og-image.jpg
FACEBOOK_APP_ID=your-facebook-app-id
```

Refer to `.env.example` for a template.

## Usage

### Global SEO Settings

Global SEO meta tags are configured in `nuxt.config.ts`. These apply to all pages by default.

### Dynamic SEO on Pages

To set dynamic SEO meta tags on individual pages:

1. Import the SEO composable:
```vue
<script setup>
import { useSEO } from '~/composables/useSEO'
</script>
```

2. Use the `setSEOMeta` function:
```vue
<script setup>
import { useSEO } from '~/composables/useSEO'

const { setSEOMeta } = useSEO()

// Set SEO meta tags for this page
setSEOMeta(
  'Page Title',           // Title
  'Page description',     // Description
  '/images/og-image.jpg', // Optional: Custom OG image
  'https://your-domain.com/page' // Optional: Page URL
)
</script>
```

## Meta Tags Included

The implementation includes the following meta tags:

### Standard SEO
- `description`

### Open Graph (Facebook)
- `og:type`
- `og:url`
- `og:title`
- `og:description`
- `og:image`
- `og:locale`

### Twitter
- `twitter:card`
- `twitter:url`
- `twitter:title`
- `twitter:description`
- `twitter:image`

### Facebook
- `fb:app_id`

## Customization

You can customize the SEO implementation by modifying:
- `app/composables/useSEO.ts` - The main SEO composable
- `nuxt.config.ts` - Global SEO settings