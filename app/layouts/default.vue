<template>
  <div class="bg-white dark:bg-dark-bg text-gray-800 dark:text-gray-200 antialiased overflow-x-hidden transition-colors duration-300">
    <Navbar />
    <slot />
    <Footer />
  </div>
</template>

<script setup lang="ts">
const { initializeTheme } = useDarkMode();
const { setupScrollReveal } = useScrollReveal();

// Initialize theme and scroll reveal on layout mount
onMounted(() => {
  initializeTheme();
  setupScrollReveal();
});
</script>
