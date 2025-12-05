<template>
  <div>
    <Hero />
    <Team />
    <CTA />
  </div>
</template>

<script setup lang="ts">
import { useSEO } from '~/composables/useSEO';

const { setupScrollReveal } = useScrollReveal();
const { setSEOMeta } = useSEO();

// Set SEO meta tags for this page
setSEOMeta(
  'Beranda',
  'Platform manajemen tugas yang dirancang untuk tim visioner',
  '/favicon.ico',
  'https://taskify-opensource.vercel.app/'
);

onMounted(() => {
  setupScrollReveal();
});
</script>
